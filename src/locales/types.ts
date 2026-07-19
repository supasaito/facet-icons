export interface Translations {
  // Command
  commandOpenPicker: string;

  // Context menu
  menuAddIcon: string;
  menuChangeIcon: string;
  menuRemoveIcon: string;

  // Property-icon context menu
  menuAddPropertyIcon: string;
  menuChangePropertyIcon: string;
  menuRemovePropertyIcon: string;

  menuPropertyIconInherited: string;

  // Folder-icon context menu
  menuAddFolderIcon: string;
  menuChangeFolderIcon: string;
  menuRemoveFolderIcon: string;

  // Picker modal
  pickerSearchPlaceholder: string;
  pickerTabEmoji: string;
  pickerTabIcons: string;
  pickerTabImage: string;
  pickerRemove: string;
  pickerNoEmoji: string;
  pickerNoIcons: string;
  pickerIconsHint: (shown: number, total: number) => string;

  // Custom-image tab & cropper
  pickerUploadImage: string;
  pickerDeleteImage: string;
  pickerImageLoadError: string;
  cropZoomIn: string;
  cropZoomOut: string;
  cropApply: string;
  cropCancel: string;
  cropCornersSquare: string;
  cropCornersRounded: string;
  cropCornersCircle: string;

  // Emoji category display names (keyed by dataset category id)
  categories: Record<string, string>;

  // "Add icon" placeholder above the note title
  placeholderAddIcon: string;

  // Settings
  settingsFrontmatterKeyName: string;
  settingsFrontmatterKeyDesc: string;
  settingsIconSizeName: string;
  settingsIconSizeDesc: string;
  settingsHoverName: string;
  settingsHoverDesc: string;
  settingsExplorerName: string;
  settingsExplorerDesc: string;
  settingsTabsName: string;
  settingsTabsDesc: string;
  settingsHidePropName: string;
  settingsHidePropDesc: string;
  settingsPropertyIconsHeading: string;
  settingsPropertyIconsName: string;
  settingsPropertyIconsDesc: string;
  settingsMergeAncestorsName: string;
  settingsMergeAncestorsDesc: string;
  settingsMigrateName: string;
  settingsMigrateDesc: string;
  settingsMigrateWarning: (count: number, key: string) => string;
  settingsCustomImagesHeading: string;
  settingsCleanupImagesName: string;
  settingsCleanupImagesDesc: string;
  settingsCleanupImagesButton: string;

  // Notice
  noticeMigrated: (oldKey: string, newKey: string, count: number) => string;
  noticeCleanedImages: (count: number) => string;
}

/** A locale file provides any subset of the strings; the rest fall back to English. */
export type LocaleStrings = Partial<Translations>;

export type PluralForms = Partial<
  Record<'zero' | 'one' | 'two' | 'few' | 'many' | 'other', string>
>;

/**
 * Picks the right plural form for `n` in `locale` using CLDR rules
 * (via Intl.PluralRules), so every language pluralizes correctly.
 */
export function plural(locale: string, n: number, forms: PluralForms): string {
  let rule: string;
  try {
    rule = new Intl.PluralRules(locale).select(n);
  } catch {
    rule = 'other';
  }
  const map = forms as Record<string, string>;
  return map[rule] ?? map.other ?? '';
}
