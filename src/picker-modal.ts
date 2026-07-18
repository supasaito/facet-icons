import {
  App,
  Modal,
  SearchComponent,
  ButtonComponent,
  Notice,
  setIcon,
  getIconIds,
} from 'obsidian';
import { EMOJI_GROUPS, Emoji } from './emojis';
import { CropView } from './crop-view';
import {
  isImageIcon,
  imageFileName,
  listImages,
  saveImage,
  deleteImage,
  resolveImageSrc,
} from './custom-icon';
import { t } from './i18n';

type PickerTab = 'emoji' | 'lucide' | 'image';

const LUCIDE_PREVIEW_LIMIT = 120;

export class FacetIconPickerModal extends Modal {
  private readonly currentIcon: string;
  private readonly onSelect: (icon: string) => void;
  private readonly onClear: () => void;

  private activeTab: PickerTab = 'emoji';
  private query = '';

  private search!: SearchComponent;
  private toolbarEl!: HTMLElement;
  private tabEmojiBtn!: ButtonComponent;
  private tabLucideBtn!: ButtonComponent;
  private tabImageBtn!: ButtonComponent;
  private gridEl!: HTMLElement;

  /** Active inline cropper on the image tab, if any. */
  private cropView: CropView | null = null;
  /** Object URL backing the image currently being cropped (revoked on teardown). */
  private cropObjectUrl: string | null = null;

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
    this.toolbarEl = toolbar;
    const tabs = toolbar.createDiv('facet-picker-tabs');

    this.tabEmojiBtn = new ButtonComponent(tabs)
      .setButtonText(t.pickerTabEmoji)
      .onClick(() => this.switchTab('emoji'));
    this.tabLucideBtn = new ButtonComponent(tabs)
      .setButtonText(t.pickerTabIcons)
      .onClick(() => this.switchTab('lucide'));
    this.tabImageBtn = new ButtonComponent(tabs)
      .setButtonText(t.pickerTabImage)
      .onClick(() => this.switchTab('image'));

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
    this.teardownCrop();
    this.contentEl.empty();
  }

  private switchTab(tab: PickerTab) {
    if (this.activeTab === tab) return;
    this.teardownCrop();
    this.activeTab = tab;
    this.query = '';
    this.search.setValue('');
    this.updateTabState();
    this.updateChromeVisibility();
    this.renderGrid();
    if (tab !== 'image') this.search.inputEl.focus();
  }

  private updateTabState() {
    this.tabEmojiBtn[this.activeTab === 'emoji' ? 'setCta' : 'removeCta']();
    this.tabLucideBtn[this.activeTab === 'lucide' ? 'setCta' : 'removeCta']();
    this.tabImageBtn[this.activeTab === 'image' ? 'setCta' : 'removeCta']();
  }

  /**
   * The search field only applies to emoji/Lucide, so it is hidden on the image
   * tab. While cropping, the toolbar is hidden too so the cropper owns the modal.
   */
  private updateChromeVisibility() {
    const searchContainer = this.search.inputEl.closest<HTMLElement>(
      '.search-input-container'
    );
    const cropping = this.cropView !== null;
    if (searchContainer) {
      searchContainer.toggle(this.activeTab !== 'image');
    }
    this.toolbarEl.toggle(!cropping);
  }

  private renderGrid() {
    this.gridEl.empty();
    if (this.activeTab === 'emoji') {
      this.renderEmojiGrid();
    } else if (this.activeTab === 'lucide') {
      this.renderLucideGrid();
    } else {
      this.renderImageTab();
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

  // ---- custom image tab --------------------------------------------------

  private renderImageTab() {
    // Upload entry point (also the drop target).
    const upload = this.gridEl.createDiv('facet-image-upload');
    const uploadIcon = upload.createDiv('facet-image-upload-icon');
    setIcon(uploadIcon, 'image-plus');
    upload.createDiv({ text: t.pickerUploadImage });

    const input = upload.createEl('input', { cls: 'facet-image-input' });
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml';
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (file) this.startCrop(file);
    });
    upload.addEventListener('click', () => input.click());

    upload.addEventListener('dragover', (e) => {
      e.preventDefault();
      upload.addClass('is-dragover');
    });
    upload.addEventListener('dragleave', () => upload.removeClass('is-dragover'));
    upload.addEventListener('drop', (e) => {
      e.preventDefault();
      upload.removeClass('is-dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith('image/')) this.startCrop(file);
    });

    this.renderImageGallery();
  }

  private async renderImageGallery() {
    const values = await listImages(this.app);
    // The tab may have changed (or the modal closed) while listing; bail if so.
    if (this.activeTab !== 'image' || this.cropView) return;

    const existing = this.gridEl.querySelector('.facet-image-gallery');
    existing?.remove();

    if (values.length === 0) return;

    const gallery = this.gridEl.createDiv('facet-image-gallery');
    values.forEach((value) => this.createImageButton(gallery, value));
  }

  private createImageButton(gallery: HTMLElement, value: string) {
    const src = resolveImageSrc(this.app, value);
    if (!src) return;

    const cell = gallery.createDiv('facet-image-cell');
    if (this.currentIcon === value) cell.addClass('is-selected');

    const btn = cell.createEl('button', { cls: 'facet-image-btn' });
    const img = btn.createEl('img', { cls: 'facet-icon-img' });
    img.src = src;
    btn.setAttribute('aria-label', imageFileName(value));
    btn.addEventListener('click', () => {
      this.onSelect(value);
      this.close();
    });

    const del = cell.createEl('button', { cls: 'facet-image-delete' });
    setIcon(del, 'x');
    del.setAttribute('aria-label', t.pickerDeleteImage);
    del.addEventListener('click', async (e) => {
      e.stopPropagation();
      await deleteImage(this.app, value);
      cell.remove();
      // Drop the whole gallery block if it just became empty.
      const galleryEl = this.gridEl.querySelector('.facet-image-gallery');
      if (galleryEl && galleryEl.childElementCount === 0) galleryEl.remove();
    });
  }

  private startCrop(file: File) {
    this.teardownCrop();
    const url = URL.createObjectURL(file);
    this.cropObjectUrl = url;

    const image = new Image();
    image.onload = () => {
      // The user may have switched tabs before the image decoded.
      if (this.activeTab !== 'image') {
        this.teardownCrop();
        return;
      }
      this.gridEl.empty();
      // Let the cropper lay out at full height instead of scrolling inside the
      // fixed-height grid.
      this.gridEl.addClass('facet-crop-active');
      this.cropView = new CropView(this.gridEl, image, {
        onApply: (blob) => this.commitCrop(blob),
        onCancel: () => this.cancelCrop(),
      });
      this.updateChromeVisibility();
    };
    image.onerror = () => {
      new Notice(t.pickerImageLoadError);
      this.cancelCrop();
    };
    image.src = url;
  }

  private async commitCrop(blob: Blob) {
    const value = await saveImage(this.app, blob);
    this.teardownCrop();
    this.onSelect(value);
    this.close();
  }

  private cancelCrop() {
    this.teardownCrop();
    this.updateChromeVisibility();
    this.renderGrid();
  }

  /** Tears down any active cropper and revokes its object URL. */
  private teardownCrop() {
    this.cropView = null;
    this.gridEl?.removeClass('facet-crop-active');
    if (this.cropObjectUrl) {
      URL.revokeObjectURL(this.cropObjectUrl);
      this.cropObjectUrl = null;
    }
  }
}
