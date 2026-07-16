import {
  App,
  Modal,
  SearchComponent,
  ButtonComponent,
  setIcon,
  getIconIds,
} from 'obsidian';
import { EMOJI_GROUPS, Emoji } from './emojis';
import { t } from './i18n';

type PickerTab = 'emoji' | 'lucide';

const LUCIDE_PREVIEW_LIMIT = 120;

export class FacetIconPickerModal extends Modal {
  private readonly currentIcon: string;
  private readonly onSelect: (icon: string) => void;
  private readonly onClear: () => void;

  private activeTab: PickerTab = 'emoji';
  private query = '';

  private search!: SearchComponent;
  private tabEmojiBtn!: ButtonComponent;
  private tabLucideBtn!: ButtonComponent;
  private gridEl!: HTMLElement;

  constructor(
    app: App,
    currentIcon: string,
    onSelect: (icon: string) => void,
    onClear: () => void
  ) {
    super(app);
    this.currentIcon = currentIcon;
    this.onSelect = onSelect;
    this.onClear = onClear;
  }

  onOpen() {
    const { contentEl, modalEl } = this;
    modalEl.addClass('facet-icon-picker-modal');
    contentEl.empty();

    // Search field (native Obsidian component — styling, clear button included).
    this.search = new SearchComponent(contentEl);
    this.search.setPlaceholder(t.pickerSearchPlaceholder);
    this.search.onChange((value) => {
      this.query = value.toLowerCase().trim();
      this.renderGrid();
    });
    this.search.inputEl.addClass('facet-picker-search');

    // Toolbar: tab switcher on the left, remove action on the right.
    const toolbar = contentEl.createDiv('facet-picker-toolbar');
    const tabs = toolbar.createDiv('facet-picker-tabs');

    this.tabEmojiBtn = new ButtonComponent(tabs)
      .setButtonText(t.pickerTabEmoji)
      .onClick(() => this.switchTab('emoji'));
    this.tabLucideBtn = new ButtonComponent(tabs)
      .setButtonText(t.pickerTabIcons)
      .onClick(() => this.switchTab('lucide'));

    if (this.currentIcon) {
      new ButtonComponent(toolbar)
        .setButtonText(t.pickerRemove)
        .setWarning()
        .onClick(() => {
          this.onClear();
          this.close();
        });
    }

    // Scrollable grid.
    this.gridEl = contentEl.createDiv('facet-picker-grid');

    this.updateTabState();
    this.renderGrid();

    this.search.inputEl.focus();
  }

  onClose() {
    this.contentEl.empty();
  }

  private switchTab(tab: PickerTab) {
    if (this.activeTab === tab) return;
    this.activeTab = tab;
    this.query = '';
    this.search.setValue('');
    this.updateTabState();
    this.renderGrid();
    this.search.inputEl.focus();
  }

  private updateTabState() {
    this.tabEmojiBtn[this.activeTab === 'emoji' ? 'setCta' : 'removeCta']();
    this.tabLucideBtn[this.activeTab === 'lucide' ? 'setCta' : 'removeCta']();
  }

  private renderGrid() {
    this.gridEl.empty();
    if (this.activeTab === 'emoji') {
      this.renderEmojiGrid();
    } else {
      this.renderLucideGrid();
    }
  }

  private renderEmptyState(message: string) {
    this.gridEl.createDiv({ text: message, cls: 'facet-picker-empty' });
  }

  private renderEmojiGrid() {
    if (this.query) {
      const matches: Emoji[] = [];
      for (const group of EMOJI_GROUPS) {
        for (const emoji of group.items) {
          if (emoji.keywords.some((k) => k.includes(this.query))) {
            matches.push(emoji);
          }
        }
      }

      if (matches.length === 0) {
        this.renderEmptyState(t.pickerNoEmoji);
        return;
      }

      const grid = this.gridEl.createDiv('facet-emoji-grid');
      matches.forEach((emoji) => this.createEmojiButton(grid, emoji));
      return;
    }

    // No query: render every category with a heading.
    EMOJI_GROUPS.forEach((group) => {
      const section = this.gridEl.createDiv('facet-picker-section');
      section.createDiv({
        text: group.category,
        cls: 'facet-picker-section-title',
      });
      const grid = section.createDiv('facet-emoji-grid');
      group.items.forEach((emoji) => this.createEmojiButton(grid, emoji));
    });
  }

  private createEmojiButton(grid: HTMLElement, emoji: Emoji) {
    const btn = grid.createEl('button', {
      text: emoji.char,
      cls: 'facet-emoji-btn',
    });
    btn.setAttribute('aria-label', emoji.keywords[0] ?? emoji.char);
    if (this.currentIcon === emoji.char) {
      btn.addClass('is-selected');
    }
    btn.addEventListener('click', () => {
      this.onSelect(emoji.char);
      this.close();
    });
  }

  private renderLucideGrid() {
    const allIconIds = getIconIds();
    const filtered = this.query
      ? allIconIds.filter((id) => id.toLowerCase().includes(this.query))
      : allIconIds;

    if (filtered.length === 0) {
      this.renderEmptyState(t.pickerNoIcons);
      return;
    }

    const displayIds = this.query
      ? filtered
      : filtered.slice(0, LUCIDE_PREVIEW_LIMIT);

    const grid = this.gridEl.createDiv('facet-lucide-grid');
    displayIds.forEach((id) => this.createLucideButton(grid, id));

    if (!this.query && filtered.length > LUCIDE_PREVIEW_LIMIT) {
      this.gridEl.createDiv({
        text: t.pickerIconsHint(LUCIDE_PREVIEW_LIMIT, filtered.length),
        cls: 'facet-picker-hint',
      });
    }
  }

  private createLucideButton(grid: HTMLElement, id: string) {
    const btn = grid.createEl('button', { cls: 'facet-lucide-btn' });
    btn.setAttribute('aria-label', id.replace(/^lucide-/, ''));
    if (this.currentIcon === id) {
      btn.addClass('is-selected');
    }

    const iconEl = btn.createDiv('facet-lucide-btn-icon');
    setIcon(iconEl, id);
    btn.createDiv({
      text: id.replace(/^lucide-/, ''),
      cls: 'facet-lucide-btn-label',
    });

    btn.addEventListener('click', () => {
      this.onSelect(id);
      this.close();
    });
  }
}
