import { Plugin, MarkdownView, WorkspaceLeaf, TFile, TFolder, FileView, setIcon, debounce, Notice } from 'obsidian';
import { FacetIconsSettings, DEFAULT_SETTINGS, FacetIconsSettingTab } from './settings';
import { FacetIconPickerModal } from './picker-modal';
import { PropertyIconManager } from './property-icons';
import { FolderIconManager } from './folder-icons';
import { onSettingsChanged } from './facet-settings';
import { FACET_MENU_SECTION } from './facet-property-menu';
import { isEmoji } from './emojis';
import { isImageIcon, resolveImageSrc } from './custom-icon';
import { t } from './i18n';

export default class FacetIconsPlugin extends Plugin {
  settings!: FacetIconsSettings;

  /** Manages per-folder custom icons for frontmatter property keys. */
  propertyIcons!: PropertyIconManager;

  /** Manages custom icons shown next to folders in the file explorer. */
  folderIcons!: FolderIconManager;

  /** Debounced full refresh, used for high-frequency workspace events. */
  private scheduleUpdate = debounce(() => this.updateAllViews(), 100, true);

  /** Injected stylesheet that hides the icon property from the Properties view. */
  private propertyStyleEl: HTMLStyleElement | null = null;

  async onload() {
    await this.loadSettings();

    // Property-key icons (a separate layer from the document icon).
    this.propertyIcons = new PropertyIconManager(this);
    this.propertyIcons.register();

    // Folder icons in the file explorer.
    this.folderIcons = new FolderIconManager(this);

    // Register setting tab
    this.addSettingTab(new FacetIconsSettingTab(this.app, this));

    // Register event listeners
    this.registerEvent(
      this.app.workspace.on('layout-change', () => this.scheduleUpdate())
    );
    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => {
        this.scheduleUpdate();
        this.propertyIcons.refresh();
      })
    );
    this.registerEvent(
      this.app.metadataCache.on('changed', (file) => {
        this.updateIconForFile(file);
        this.propertyIcons.refresh();
      })
    );
    // Watch hand-edits to any .facet-settings.yaml across the vault.
    this.registerEvent(
      onSettingsChanged(this.app.vault, () => {
        this.propertyIcons.handleExternalChange();
        this.folderIcons.handleExternalChange();
      })
    );
    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        if (file instanceof TFile) {
          // If a file is renamed, clean up the old path in explorer and update the new one
          this.removeExplorerIconForPath(oldPath);
          this.updateIconForFile(file);
        } else if (file instanceof TFolder) {
          // A folder move/rename carries its settings file along; drop stale
          // path-keyed cache entries and re-render.
          this.folderIcons.handleExternalChange();
        }
      })
    );
    this.registerEvent(
      this.app.vault.on('delete', (file) => {
        if (file instanceof TFile) {
          this.removeExplorerIconForPath(file.path);
        } else if (file instanceof TFolder) {
          this.folderIcons.handleExternalChange();
        }
      })
    );

    // Context menu entry — covers both the file explorer and the tab header,
    // since Obsidian routes both through the 'file-menu' event.
    this.registerEvent(
      this.app.workspace.on('file-menu', (menu, file) => {
        if (file instanceof TFolder) {
          this.folderIcons.addMenuItems(menu, file);
          return;
        }
        if (!(file instanceof TFile) || file.extension !== 'md') return;
        const currentIcon = this.getIconForFile(file);
        menu.addItem((item) => {
          item
            .setSection(FACET_MENU_SECTION)
            .setTitle(currentIcon ? t.menuChangeIcon : t.menuAddIcon)
            .setIcon('smile')
            .onClick(() => {
              new FacetIconPickerModal(
                this.app,
                currentIcon,
                (selectedIcon) => this.setIconForFile(file, selectedIcon),
                () => this.setIconForFile(file, '')
              ).open();
            });
        });
        if (currentIcon) {
          menu.addItem((item) => {
            item
              .setSection(FACET_MENU_SECTION)
              .setTitle(t.menuRemoveIcon)
              .setIcon('trash')
              .onClick(() => this.setIconForFile(file, ''));
          });
        }
      })
    );

    // Command to manually open the icon picker for the active file
    this.addCommand({
      id: 'open-icon-picker',
      name: t.commandOpenPicker,
      checkCallback: (checking: boolean) => {
        const activeFile = this.app.workspace.getActiveFile();
        if (activeFile) {
          if (!checking) {
            const currentIcon = this.getIconForFile(activeFile);
            new FacetIconPickerModal(
              this.app,
              currentIcon,
              (selectedIcon) => this.setIconForFile(activeFile, selectedIcon),
              () => this.setIconForFile(activeFile, '')
            ).open();
          }
          return true;
        }
        return false;
      }
    });

    // Apply property-hiding stylesheet according to current settings.
    this.updatePropertyVisibility();

    // Run initial update on load
    this.app.workspace.onLayoutReady(() => {
      this.updateAllViews();
      this.propertyIcons.refresh();
    });
  }

  onunload() {
    // Cleanup all injected DOM elements and restore original tab icons
    this.removeAllInjectedElements();
    this.restoreAllTabIcons();
    this.restoreAllExplorerIcons();
    this.propertyIcons.restoreAll();
    this.folderIcons.restoreAll();
    this.propertyStyleEl?.remove();
    this.propertyStyleEl = null;
  }

  /**
   * Shows or hides the icon frontmatter property in the Properties view by
   * injecting a stylesheet scoped to the current property key.
   */
  updatePropertyVisibility() {
    if (!this.propertyStyleEl) {
      this.propertyStyleEl = document.createElement('style');
      document.head.appendChild(this.propertyStyleEl);
    }

    if (this.settings.hideIconProperty && this.settings.frontmatterKey) {
      // Property keys are lowercased in the Properties UI's data attribute.
      const key = this.settings.frontmatterKey
        .toLowerCase()
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"');
      this.propertyStyleEl.textContent =
        `.metadata-property[data-property-key="${key}"] { display: none; }`;
    } else {
      this.propertyStyleEl.textContent = '';
    }
  }

  /**
   * Renames the icon frontmatter property across the whole vault when the
   * configured key changes. Only files that actually contain the old key are
   * rewritten. Returns the number of files changed.
   */
  async migrateFrontmatterKey(oldKey: string, newKey: string): Promise<number> {
    if (!oldKey || !newKey || oldKey === newKey) return 0;

    // Prefilter via the metadata cache so we only rewrite files that need it.
    const targets = this.app.vault.getMarkdownFiles().filter((file) => {
      const frontmatter = this.app.metadataCache.getFileCache(file)?.frontmatter;
      return frontmatter != null && oldKey in frontmatter;
    });

    let migrated = 0;
    for (const file of targets) {
      await this.app.fileManager.processFrontMatter(file, (frontmatter) => {
        if (!(oldKey in frontmatter)) return;
        // Don't clobber an existing value already stored under the new key.
        if (!(newKey in frontmatter)) {
          frontmatter[newKey] = frontmatter[oldKey];
        }
        delete frontmatter[oldKey];
      });
      migrated++;
    }

    new Notice(t.noticeMigrated(oldKey, newKey, migrated));
    return migrated;
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  /**
   * Reads the icon value from the file's frontmatter.
   */
  getIconForFile(file: TFile): string {
    const fileCache = this.app.metadataCache.getFileCache(file);
    const value = fileCache?.frontmatter?.[this.settings.frontmatterKey];
    // Coerce to string: a hand-edited frontmatter value may be a number or
    // boolean (e.g. `icon: 123`), which would otherwise flow into isEmoji/setIcon.
    return value == null ? '' : String(value);
  }

  /**
   * Writes the icon value to the file's frontmatter.
   */
  async setIconForFile(file: TFile, icon: string) {
    await this.app.fileManager.processFrontMatter(file, (frontmatter) => {
      if (icon) {
        frontmatter[this.settings.frontmatterKey] = icon;
      } else {
        delete frontmatter[this.settings.frontmatterKey];
      }
    });
  }

  /**
   * Refreshes the icon rendering across all open leaves and explorer.
   */
  updateAllViews() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      this.updateTabIcon(leaf);
      
      if (leaf.view instanceof MarkdownView) {
        this.updateNoteTitleIcon(leaf.view);
      }
    });

    this.updateAllExplorerIcons();
    this.folderIcons.refresh();
  }

  /**
   * Refreshes icons for a specific file.
   */
  updateIconForFile(file: TFile) {
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (leaf.view instanceof FileView && leaf.view.file === file) {
        this.updateTabIcon(leaf);
        if (leaf.view instanceof MarkdownView) {
          this.updateNoteTitleIcon(leaf.view);
        }
      }
    });

    this.updateExplorerIconForFile(file);
  }

  /**
   * Renders or removes the large icon above the note title.
   */
  updateNoteTitleIcon(view: MarkdownView) {
    const file = view.file;
    if (!file) return;

    const icon = this.getIconForFile(file);
    const contentEl = view.contentEl;

    // We look for .inline-title elements (both Editor and Preview mode)
    const inlineTitles = contentEl.querySelectorAll('.inline-title');
    
    if (inlineTitles.length > 0) {
      inlineTitles.forEach((inlineTitle) => {
        this.renderIconContainerBefore(inlineTitle as HTMLElement, file, icon);
      });
    } else {
      // Fallback: If inline titles are disabled, we insert into the sizers
      const editorSizer = contentEl.querySelector('.markdown-source-view .cm-sizer');
      const previewSizer = contentEl.querySelector('.markdown-preview-view .markdown-preview-sizer');

      if (editorSizer) {
        this.renderIconContainerPrepend(editorSizer as HTMLElement, file, icon);
      }
      if (previewSizer) {
        this.renderIconContainerPrepend(previewSizer as HTMLElement, file, icon);
      }
    }
  }

  private renderIconContainerBefore(siblingEl: HTMLElement, file: TFile, icon: string) {
    let container = siblingEl.previousElementSibling;
    if (!container || !container.hasClass('facet-icon-container')) {
      container = document.createElement('div');
      container.addClass('facet-icon-container');
      siblingEl.insertAdjacentElement('beforebegin', container);
    }
    this.populateIconContainer(container as HTMLElement, file, icon);
  }

  private renderIconContainerPrepend(parentEl: HTMLElement, file: TFile, icon: string) {
    let container = parentEl.querySelector('.facet-icon-container');
    if (!container) {
      container = document.createElement('div');
      container.addClass('facet-icon-container');
      parentEl.insertAdjacentElement('afterbegin', container);
    }
    this.populateIconContainer(container as HTMLElement, file, icon);
  }

  /**
   * Renders an icon value (custom image, emoji, or Lucide id) into a plain
   * element. Callers that need extra state classes (tab/folder emoji sizing)
   * handle those separately; this covers the common image/emoji/icon split.
   */
  private renderIconValue(el: HTMLElement, icon: string) {
    if (isImageIcon(icon)) {
      const src = resolveImageSrc(this.app, icon);
      if (src) {
        const img = el.createEl('img', { cls: 'facet-icon-img' });
        img.src = src;
      }
    } else if (isEmoji(icon)) {
      el.setText(icon);
    } else {
      setIcon(el, icon);
    }
  }

  private populateIconContainer(container: HTMLElement, file: TFile, icon: string) {
    container.empty();
    container.style.setProperty('--facet-icon-size', `${this.settings.iconSize}px`);
    container.toggleClass('facet-hover-mode', this.settings.showPlaceholderOnHover);

    if (icon) {
      const iconEl = container.createDiv('facet-icon-view');
      this.renderIconValue(iconEl, icon);

      iconEl.addEventListener('click', () => {
        new FacetIconPickerModal(
          this.app,
          icon,
          (selectedIcon) => this.setIconForFile(file, selectedIcon),
          () => this.setIconForFile(file, '')
        ).open();
      });
    } else {
      // Render hover placeholder
      const placeholder = container.createEl('button', {
        cls: 'facet-icon-placeholder'
      });
      
      const iconSpan = placeholder.createSpan();
      setIcon(iconSpan, 'smile');
      placeholder.createSpan({ text: t.placeholderAddIcon });

      placeholder.addEventListener('click', () => {
        new FacetIconPickerModal(
          this.app,
          '',
          (selectedIcon) => this.setIconForFile(file, selectedIcon),
          () => this.setIconForFile(file, '')
        ).open();
      });
    }
  }

  /**
   * Updates the icon in the tab header for a specific leaf.
   */
  updateTabIcon(leaf: WorkspaceLeaf) {
    if (!this.settings.showInTabs) {
      this.restoreTabIcon(leaf);
      return;
    }

    const view = leaf.view;
    if (!(view instanceof FileView) || !view.file) return;

    const file = view.file;
    const icon = this.getIconForFile(file);
    // Undocumented internal property. If Obsidian ever renames/removes it this
    // is undefined and we bail out below, leaving the default tab icon intact.
    const tabIconEl = (leaf as any).tabHeaderInnerIconEl as HTMLElement | undefined;

    if (!tabIconEl) return;

    if (icon) {
      tabIconEl.empty();
      tabIconEl.addClass('facet-tab-overridden');
      tabIconEl.toggleClass('facet-tab-emoji', isEmoji(icon));
      this.renderIconValue(tabIconEl, icon);
    } else {
      this.restoreTabIcon(leaf);
    }
  }

  private restoreTabIcon(leaf: WorkspaceLeaf) {
    // Undocumented internal property (see updateTabIcon). Guarded: if it is
    // missing we simply return and leave the default tab icon untouched.
    const tabIconEl = (leaf as any).tabHeaderInnerIconEl as HTMLElement | undefined;
    if (!tabIconEl || !tabIconEl.hasClass('facet-tab-overridden')) return;
    // Restore Obsidian's own tab icon by re-rendering the view's default icon.
    tabIconEl.removeClasses(['facet-tab-overridden', 'facet-tab-emoji']);
    tabIconEl.empty();
    setIcon(tabIconEl, leaf.view.getIcon());
  }

  private restoreAllTabIcons() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      this.restoreTabIcon(leaf);
    });
  }

  /**
   * Updates the custom icon in the File Explorer sidebar for a file.
   */
  updateExplorerIconForFile(file: TFile) {
    if (!this.settings.showInFileExplorer) {
      this.removeExplorerIconForPath(file.path);
      return;
    }

    const icon = this.getIconForFile(file);
    const titleEl = document.querySelector(
      `.nav-file-title[data-path="${CSS.escape(file.path)}"]`
    );

    if (!titleEl) return;

    if (icon) {
      titleEl.addClass('facet-has-custom-icon');
      
      let iconEl = titleEl.querySelector('.facet-explorer-icon');
      if (!iconEl) {
        iconEl = document.createElement('span');
        iconEl.addClass('facet-explorer-icon');
        const contentEl = titleEl.querySelector('.nav-file-title-content');
        if (contentEl) {
          titleEl.insertBefore(iconEl, contentEl);
        } else {
          titleEl.appendChild(iconEl);
        }
      }
      
      iconEl.empty();
      this.renderIconValue(iconEl as HTMLElement, icon);
    } else {
      this.removeExplorerIconForPath(file.path);
    }
  }

  private removeExplorerIconForPath(path: string) {
    const titleEl = document.querySelector(
      `.nav-file-title[data-path="${CSS.escape(path)}"]`
    );
    if (titleEl) {
      titleEl.removeClass('facet-has-custom-icon');
      const iconEl = titleEl.querySelector('.facet-explorer-icon');
      if (iconEl) iconEl.remove();
    }
  }

  private updateAllExplorerIcons() {
    if (!this.settings.showInFileExplorer) {
      this.restoreAllExplorerIcons();
      return;
    }

    // Iterate only the explorer rows currently rendered in the DOM, so cost
    // scales with what's visible rather than with the whole vault.
    const titleEls = document.querySelectorAll('.nav-file-title[data-path]');
    titleEls.forEach((el) => {
      const path = el.getAttribute('data-path');
      if (!path) return;
      const file = this.app.vault.getAbstractFileByPath(path);
      if (file instanceof TFile) {
        this.updateExplorerIconForFile(file);
      }
    });
  }

  private restoreAllExplorerIcons() {
    const customIcons = document.querySelectorAll('.facet-explorer-icon');
    customIcons.forEach((el) => el.remove());

    const titleEls = document.querySelectorAll('.facet-has-custom-icon');
    titleEls.forEach((el) => el.removeClass('facet-has-custom-icon'));
  }

  private removeAllInjectedElements() {
    const elements = document.querySelectorAll('.facet-icon-container');
    elements.forEach((el) => el.remove());
  }
}
