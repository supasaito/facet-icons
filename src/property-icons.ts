/**
 * Custom icons for frontmatter *property keys*, scoped per directory.
 *
 * This is a separate layer from the document icon (the `icon:` frontmatter
 * handled in `main.ts`): here we decorate individual property rows in the
 * Properties panel based on a per-folder key→icon map read from the hidden
 * `.facet-settings.yaml` (see `facet-settings.ts`). The two never replace each
 * other — a note can have both its own icon and decorated properties.
 *
 * There is no public API for property-row icons, so — like the tab-icon and
 * explorer overrides in `main.ts` — we override the DOM. We hide (never delete)
 * the native type-icon and add our own child, so removing the override cleanly
 * restores Obsidian's own icon.
 */
import { App, TFile, Menu, MarkdownView, setIcon, debounce } from 'obsidian';
import { FacetIconPickerModal } from './picker-modal';
import { isEmoji } from './emojis';
import { isImageIcon, resolveImageSrc } from './custom-icon';
import { readSection, writeSection, folderChainForFile } from './facet-settings';
import {
  installFacetPropertyMenuTrigger,
  registerFacetPropertyMenu,
  FacetPropertyMenuContext,
} from './facet-property-menu';
import { t } from './i18n';
import type FacetIconsPlugin from './main';

/** Top-level namespace this plugin owns inside `.facet-settings.yaml`. */
const NAMESPACE = 'propertyIcons';

type PropertyIconMap = Record<string, string>;

export class PropertyIconManager {
  /** Raw per-folder section, keyed by folder path (`''` = root). `null` = loaded, none. */
  private cache = new Map<string, PropertyIconMap | null>();

  private scheduleRender = debounce(() => this.renderOpenViews(), 50, true);

  /**
   * Watches property containers for DOM rebuilds. Obsidian recreates a
   * property row (and its icon element) when its *type* changes — a change that
   * touches `types.json`, not the note frontmatter, so no `metadataCache`
   * event fires and our override would silently vanish. These observers catch
   * the rebuild and re-apply. Keyed by container so we observe each at most
   * once; all are disconnected before we mutate, so our own writes don't
   * re-trigger them.
   */
  private observers = new Map<HTMLElement, MutationObserver>();

  constructor(private plugin: FacetIconsPlugin) {}

  private get app(): App {
    return this.plugin.app;
  }

  private get adapter() {
    return this.app.vault.adapter;
  }

  /**
   * Installs the shared property-icon menu trigger and contributes this
   * plugin's items. The trigger and contributor are pooled with any other
   * facet-* plugin so a single merged menu opens on the icon (see
   * `facet-property-menu.ts`).
   */
  register() {
    installFacetPropertyMenuTrigger(this.plugin, this.app);
    this.plugin.register(
      registerFacetPropertyMenu((menu, ctx) => this.buildMenu(menu, ctx))
    );
  }

  // ---- data --------------------------------------------------------------

  /** Loads any not-yet-cached ancestor folders for a file, then re-renders. */
  async ensureLoadedForFile(file: TFile): Promise<void> {
    let changed = false;
    for (const folder of folderChainForFile(file.path)) {
      if (!this.cache.has(folder)) {
        this.cache.set(
          folder,
          await readSection<PropertyIconMap>(this.adapter, folder, NAMESPACE)
        );
        changed = true;
      }
    }
    if (changed) this.scheduleRender();
  }

  /** Effective key→icon map for a file, from the cache (uncached = empty). */
  private resolve(file: TFile): PropertyIconMap {
    const folders = folderChainForFile(file.path);

    if (!this.plugin.settings.mergeAncestors) {
      for (let i = folders.length - 1; i >= 0; i--) {
        const section = this.cache.get(folders[i]!);
        if (section) return section;
      }
      return {};
    }

    const merged: PropertyIconMap = {};
    for (const folder of folders) {
      const section = this.cache.get(folder);
      if (section) Object.assign(merged, section);
    }
    return merged;
  }

  // ---- lifecycle ---------------------------------------------------------

  /** Warms the cache for the active file and re-renders. */
  refresh() {
    const file = this.app.workspace.getActiveFile();
    if (file) this.ensureLoadedForFile(file);
    this.scheduleRender();
  }

  /** Drops the cache after an external edit to a settings file, then reloads. */
  handleExternalChange() {
    this.cache.clear();
    this.refresh();
  }

  // ---- rendering ---------------------------------------------------------

  renderOpenViews() {
    // Silence observers first: everything below mutates the DOM, and we don't
    // want our own writes to schedule another render. Live containers get a
    // fresh observer in applyToScope; dropped ones stay disconnected.
    this.disconnectObservers();

    if (!this.plugin.settings.showPropertyIcons) {
      this.restoreAll();
      return;
    }

    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (view instanceof MarkdownView && view.file) {
        this.applyToScope(view.contentEl, view.file);
      } else if (view.getViewType() === 'file-properties') {
        // The core "File properties" sidebar always reflects the active file.
        const file = this.app.workspace.getActiveFile();
        if (file) this.applyToScope(view.containerEl, file);
      }
    });
  }

  private applyToScope(scope: HTMLElement, file: TFile) {
    const map = this.resolve(file);
    const props = scope.querySelectorAll<HTMLElement>(
      '.metadata-property[data-property-key]'
    );
    props.forEach((prop) => {
      const key = prop.getAttribute('data-property-key');
      const iconEl = prop.querySelector<HTMLElement>('.metadata-property-icon');
      if (!iconEl) return;

      const icon = key ? map[key] : undefined;
      if (icon) {
        this.overrideIcon(iconEl, icon);
      } else {
        this.restoreIcon(iconEl);
      }
    });

    // Re-apply whenever Obsidian rebuilds a row (e.g. a property-type change).
    const container = props[0]?.parentElement;
    if (container) this.observeContainer(container);
  }

  /** Observes a property container for row rebuilds (idempotent per element). */
  private observeContainer(container: HTMLElement) {
    if (this.observers.has(container)) return;
    const observer = new MutationObserver(() => this.scheduleRender());
    observer.observe(container, { childList: true, subtree: true });
    this.observers.set(container, observer);
  }

  /** Stops watching every container (called before any of our own DOM writes). */
  private disconnectObservers() {
    this.observers.forEach((observer) => observer.disconnect());
    this.observers.clear();
  }

  private overrideIcon(iconEl: HTMLElement, icon: string) {
    iconEl.addClass('facet-property-overridden');
    let custom = iconEl.querySelector<HTMLElement>(':scope > .facet-property-icon');
    if (!custom) custom = iconEl.createSpan('facet-property-icon');

    custom.empty();
    if (isImageIcon(icon)) {
      custom.removeClass('facet-property-emoji');
      const src = resolveImageSrc(this.app, icon);
      if (src) {
        const img = custom.createEl('img', { cls: 'facet-icon-img' });
        img.src = src;
      }
    } else if (isEmoji(icon)) {
      custom.addClass('facet-property-emoji');
      custom.setText(icon);
    } else {
      custom.removeClass('facet-property-emoji');
      setIcon(custom, icon);
    }
  }

  private restoreIcon(iconEl: HTMLElement) {
    if (!iconEl.hasClass('facet-property-overridden')) return;
    iconEl.removeClass('facet-property-overridden');
    iconEl.querySelector(':scope > .facet-property-icon')?.remove();
  }

  /** Removes every override so Obsidian's native property icons show again. */
  restoreAll() {
    this.disconnectObservers();
    document
      .querySelectorAll<HTMLElement>('.metadata-property-icon.facet-property-overridden')
      .forEach((el) => this.restoreIcon(el));
  }

  // ---- editing -----------------------------------------------------------

  /** Adds this plugin's items to the shared property-icon menu. */
  private buildMenu(menu: Menu, ctx: FacetPropertyMenuContext) {
    const { file, key } = ctx;
    const current = this.resolve(file)[key] ?? '';
    menu.addItem((item) =>
      item
        .setTitle(current ? t.menuChangePropertyIcon : t.menuAddPropertyIcon)
        .setIcon('smile')
        .onClick(() => {
          new FacetIconPickerModal(
            this.app,
            current,
            (selected) => this.setIconForProperty(file, key, selected),
            () => this.setIconForProperty(file, key, '')
          ).open();
        })
    );
    if (current) {
      // Removal only writes to the note's own folder, so it can only clear an
      // icon defined *there*. An inherited value (from a parent folder) can't be
      // removed from here — keep the item visible but disabled, and explain why.
      const owned = this.isOwnedHere(file, key);
      menu.addItem((item) => {
        item.setTitle(t.menuRemovePropertyIcon).setIcon('trash');
        if (owned) {
          item.onClick(() => this.setIconForProperty(file, key, ''));
        } else {
          item.setDisabled(true);
        }
      });
      if (!owned) {
        menu.addItem((item) =>
          item
            .setTitle(t.menuPropertyIconInherited)
            .setIcon('info')
            .setDisabled(true)
        );
      }
    }
  }

  /** The single folder that this note's property-icon edits write to (`''` = root). */
  private writableFolderPath(file: TFile): string {
    return file.parent && !file.parent.isRoot() ? file.parent.path : '';
  }

  /**
   * True if `key` is defined in the note's own writable folder (so it can be
   * removed from here), as opposed to being inherited from a parent folder.
   */
  private isOwnedHere(file: TFile, key: string): boolean {
    const own = this.cache.get(this.writableFolderPath(file));
    return !!(own && own[key]);
  }

  /** Writes (or clears) a key→icon mapping in the note's parent folder. */
  private async setIconForProperty(file: TFile, key: string, icon: string) {
    const folder = this.writableFolderPath(file);
    const section =
      (await readSection<PropertyIconMap>(this.adapter, folder, NAMESPACE)) ?? {};

    if (icon) section[key] = icon;
    else delete section[key];

    await writeSection(
      this.adapter,
      folder,
      NAMESPACE,
      Object.keys(section).length ? section : null
    );

    this.cache.delete(folder);
    await this.ensureLoadedForFile(file);
    this.renderOpenViews();
  }
}
