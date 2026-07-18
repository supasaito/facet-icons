import { App, Notice, PluginSettingTab, Setting } from 'obsidian';
import FacetIconsPlugin from './main';
import { deleteOrphans } from './custom-icon';
import { t } from './i18n';

export interface FacetIconsSettings {
  frontmatterKey: string;
  iconSize: number;
  showPlaceholderOnHover: boolean;
  showInFileExplorer: boolean;
  showInTabs: boolean;
  hideIconProperty: boolean;
  migrateOnKeyChange: boolean;
  showPropertyIcons: boolean;
  mergeAncestors: boolean;
}

export const DEFAULT_SETTINGS: FacetIconsSettings = {
  frontmatterKey: 'icon',
  iconSize: 40,
  showPlaceholderOnHover: true,
  showInFileExplorer: true,
  showInTabs: true,
  hideIconProperty: false,
  migrateOnKeyChange: false,
  showPropertyIcons: true,
  mergeAncestors: true,
};

export class FacetIconsSettingTab extends PluginSettingTab {
  plugin: FacetIconsPlugin;

  constructor(app: App, plugin: FacetIconsPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    // Assigned once the migration setting is built; called to refresh its
    // warning (affected-file count) whenever the property key changes.
    let refreshMigrateWarning: () => void = () => {};

    new Setting(containerEl)
      .setName(t.settingsFrontmatterKeyName)
      .setDesc(t.settingsFrontmatterKeyDesc)
      .addText((text) => {
        // Remember the key when editing starts, so migration on blur knows the
        // "from" key without reacting to every intermediate keystroke.
        let keyAtFocus = this.plugin.settings.frontmatterKey;
        text
          .setPlaceholder('icon')
          .setValue(this.plugin.settings.frontmatterKey)
          .onChange(async (value) => {
            this.plugin.settings.frontmatterKey = value.trim() || 'icon';
            await this.plugin.saveSettings();
            this.plugin.updatePropertyVisibility();
          });
        text.inputEl.addEventListener('focus', () => {
          keyAtFocus = this.plugin.settings.frontmatterKey;
        });
        text.inputEl.addEventListener('blur', async () => {
          const newKey = this.plugin.settings.frontmatterKey;
          if (this.plugin.settings.migrateOnKeyChange && newKey !== keyAtFocus) {
            await this.plugin.migrateFrontmatterKey(keyAtFocus, newKey);
          }
          keyAtFocus = newKey;
          this.plugin.updateAllViews();
          refreshMigrateWarning();
        });
      });

    const migrateSetting = new Setting(containerEl)
      .setName(t.settingsMigrateName)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.migrateOnKeyChange)
          .onChange(async (value) => {
            this.plugin.settings.migrateOnKeyChange = value;
            await this.plugin.saveSettings();
            refreshMigrateWarning();
          })
      );

    refreshMigrateWarning = () => {
      const { descEl } = migrateSetting;
      descEl.empty();
      descEl.appendText(t.settingsMigrateDesc);

      // Only surface the affected-file warning while migration is enabled.
      if (!this.plugin.settings.migrateOnKeyChange) return;

      const key = this.plugin.settings.frontmatterKey;
      const count = this.app.vault.getMarkdownFiles().filter((file) => {
        const frontmatter = this.app.metadataCache.getFileCache(file)?.frontmatter;
        return frontmatter != null && key in frontmatter;
      }).length;

      descEl.createEl('br');
      descEl.createSpan({
        cls: 'facet-settings-warning',
        text: t.settingsMigrateWarning(count, key),
      });
    };
    refreshMigrateWarning();

    new Setting(containerEl)
      .setName(t.settingsIconSizeName)
      .setDesc(t.settingsIconSizeDesc)
      .addSlider((slider) =>
        slider
          .setLimits(32, 64, 2)
          .setValue(this.plugin.settings.iconSize)
          .setDynamicTooltip()
          .onChange(async (value) => {
            this.plugin.settings.iconSize = value;
            await this.plugin.saveSettings();
            this.plugin.updateAllViews();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsHoverName)
      .setDesc(t.settingsHoverDesc)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.showPlaceholderOnHover)
          .onChange(async (value) => {
            this.plugin.settings.showPlaceholderOnHover = value;
            await this.plugin.saveSettings();
            this.plugin.updateAllViews();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsExplorerName)
      .setDesc(t.settingsExplorerDesc)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.showInFileExplorer)
          .onChange(async (value) => {
            this.plugin.settings.showInFileExplorer = value;
            await this.plugin.saveSettings();
            this.plugin.updateAllViews();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsTabsName)
      .setDesc(t.settingsTabsDesc)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.showInTabs)
          .onChange(async (value) => {
            this.plugin.settings.showInTabs = value;
            await this.plugin.saveSettings();
            this.plugin.updateAllViews();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsHidePropName)
      .setDesc(t.settingsHidePropDesc)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.hideIconProperty)
          .onChange(async (value) => {
            this.plugin.settings.hideIconProperty = value;
            await this.plugin.saveSettings();
            this.plugin.updatePropertyVisibility();
          })
      );

    new Setting(containerEl).setName(t.settingsPropertyIconsHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsPropertyIconsName)
      .setDesc(t.settingsPropertyIconsDesc)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.showPropertyIcons)
          .onChange(async (value) => {
            this.plugin.settings.showPropertyIcons = value;
            await this.plugin.saveSettings();
            this.plugin.propertyIcons.refresh();
          })
      );

    new Setting(containerEl)
      .setName(t.settingsMergeAncestorsName)
      .setDesc(t.settingsMergeAncestorsDesc)
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.settings.mergeAncestors)
          .onChange(async (value) => {
            this.plugin.settings.mergeAncestors = value;
            await this.plugin.saveSettings();
            this.plugin.propertyIcons.refresh();
          })
      );

    new Setting(containerEl).setName(t.settingsCustomImagesHeading).setHeading();

    new Setting(containerEl)
      .setName(t.settingsCleanupImagesName)
      .setDesc(t.settingsCleanupImagesDesc)
      .addButton((button) =>
        button
          .setButtonText(t.settingsCleanupImagesButton)
          .onClick(async () => {
            button.setDisabled(true);
            try {
              const removed = await deleteOrphans(
                this.app,
                this.plugin.settings.frontmatterKey
              );
              new Notice(t.noticeCleanedImages(removed));
            } finally {
              button.setDisabled(false);
            }
          })
      );
  }
}
