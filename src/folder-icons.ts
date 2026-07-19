/**
 * Custom icons for *folders*, shown in the file explorer next to the folder
 * name and set from the folder's right-click menu.
 *
 * Folders have no frontmatter, so — unlike the document icon — a folder's icon
 * is stored in that folder's own hidden `.facet-settings.yaml` (see
 * `facet-settings.ts`), under the `folder` namespace as `{ icon }`. Keeping it
 * inside the folder means the icon travels with the folder when it is moved or
 * renamed, and stays plain-text and hand-editable.
 *
 * There is no public API for folder-row icons, so we inject our own element
 * into `.nav-folder-title`. Folders show no icon natively (only a collapse
 * arrow), so we simply add one rather than overriding anything.
 */
import { App, TFolder, setIcon, debounce } from 'obsidian';
import { FacetIconPickerModal } from './picker-modal';
import { isEmoji } from './emojis';
import { isImageIcon, resolveImageSrc } from './custom-icon';
import { readSection, writeSection } from './facet-settings';
import { FACET_MENU_SECTION } from './facet-property-menu';
import { t } from './i18n';
import type { Menu } from 'obsidian';
import type FacetIconsPlugin from './main';

/** Top-level namespace this feature owns inside `.facet-settings.yaml`. */
const NAMESPACE = 'folder';

type FolderIconData = { icon?: string };

export class FolderIconManager {
  /** folderPath → icon string (`''` = loaded, no icon). */
  private cache = new Map<string, string>();

  private scheduleRender = debounce(() => this.renderExplorer(), 50, true);

  constructor(private plugin: FacetIconsPlugin) {}

  private get app(): App {
    return this.plugin.app;
  }

  private get adapter() {
    return this.app.vault.adapter;
  }

  /** Storage path for a folder (`''` = vault root). */
  private pathOf(folder: TFolder): string {
    return folder.isRoot() ? '' : folder.path;
  }

  // ---- data --------------------------------------------------------------

  /** Loads a single folder's icon into the cache. Returns true if newly loaded. */
  private async ensureLoaded(folderPath: string): Promise<boolean> {
    if (this.cache.has(folderPath)) return false;
    const section = await readSection<FolderIconData>(
      this.adapter,
      folderPath,
      NAMESPACE
    );
    this.cache.set(folderPath, section?.icon ?? '');
    return true;
  }

  /** Warms the cache for every folder row currently in the explorer. */
  private async loadVisibleFolders(): Promise<void> {
    let changed = false;
    for (const path of this.visibleFolderPaths()) {
      if (await this.ensureLoaded(path)) changed = true;
    }
    if (changed) this.scheduleRender();
  }

  private visibleFolderPaths(): Set<string> {
    const paths = new Set<string>();
    document
      .querySelectorAll('.nav-folder-title[data-path]')
      .forEach((el) => {
        const path = el.getAttribute('data-path');
        if (path) paths.add(path);
      });
    return paths;
  }

  // ---- lifecycle ---------------------------------------------------------

  /** Warms the cache for visible folders and re-renders. */
  refresh() {
    this.loadVisibleFolders();
    this.scheduleRender();
  }

  /** Drops the cache after an external edit / folder move, then reloads. */
  handleExternalChange() {
    this.cache.clear();
    this.refresh();
  }

  // ---- rendering ---------------------------------------------------------

  renderExplorer() {
    if (!this.plugin.settings.showInFileExplorer) {
      this.restoreAll();
      return;
    }

    document
      .querySelectorAll<HTMLElement>('.nav-folder-title[data-path]')
      .forEach((titleEl) => {
        const path = titleEl.getAttribute('data-path');
        const icon = path ? this.cache.get(path) ?? '' : '';
        if (icon) this.renderIcon(titleEl, icon);
        else this.removeIcon(titleEl);
      });
  }

  private renderIcon(titleEl: HTMLElement, icon: string) {
    titleEl.addClass('facet-has-folder-icon');
    let iconEl = titleEl.querySelector<HTMLElement>(':scope > .facet-folder-icon');
    if (!iconEl) {
      iconEl = createSpan('facet-folder-icon');
      const contentEl = titleEl.querySelector('.nav-folder-title-content');
      if (contentEl) titleEl.insertBefore(iconEl, contentEl);
      else titleEl.appendChild(iconEl);
    }

    iconEl.empty();
    if (isImageIcon(icon)) {
      iconEl.removeClass('facet-folder-emoji');
      const src = resolveImageSrc(this.app, icon);
      if (src) {
        const img = iconEl.createEl('img', { cls: 'facet-icon-img' });
        img.src = src;
      }
    } else if (isEmoji(icon)) {
      iconEl.addClass('facet-folder-emoji');
      iconEl.setText(icon);
    } else {
      iconEl.removeClass('facet-folder-emoji');
      setIcon(iconEl, icon);
    }
  }

  private removeIcon(titleEl: HTMLElement) {
    if (!titleEl.hasClass('facet-has-folder-icon')) return;
    titleEl.removeClass('facet-has-folder-icon');
    titleEl.querySelector(':scope > .facet-folder-icon')?.remove();
  }

  /** Removes every injected folder icon (used on unload / when disabled). */
  restoreAll() {
    document
      .querySelectorAll<HTMLElement>('.nav-folder-title.facet-has-folder-icon')
      .forEach((el) => this.removeIcon(el));
  }

  // ---- editing -----------------------------------------------------------

  /** Adds the Add/Change/Remove folder-icon items to a folder's file-menu. */
  addMenuItems(menu: Menu, folder: TFolder) {
    // The folder is visible in the explorer (it was right-clicked), so its
    // icon is already cached from the last render; default to none otherwise.
    const current = this.cache.get(folder.path) ?? '';

    menu.addItem((item) =>
      item
        .setSection(FACET_MENU_SECTION)
        .setTitle(current ? t.menuChangeFolderIcon : t.menuAddFolderIcon)
        .setIcon('smile')
        .onClick(() => {
          new FacetIconPickerModal(
            this.app,
            current,
            (selected) => this.setIcon(folder, selected),
            () => this.setIcon(folder, '')
          ).open();
        })
    );

    if (current) {
      menu.addItem((item) =>
        item
          .setSection(FACET_MENU_SECTION)
          .setTitle(t.menuRemoveFolderIcon)
          .setIcon('trash')
          .onClick(() => this.setIcon(folder, ''))
      );
    }
  }

  /** Writes (or clears) a folder's icon in its own `.facet-settings.yaml`. */
  private async setIcon(folder: TFolder, icon: string) {
    await writeSection(
      this.adapter,
      this.pathOf(folder),
      NAMESPACE,
      icon ? { icon } : null
    );
    this.cache.set(folder.path, icon);
    this.renderExplorer();
  }
}
