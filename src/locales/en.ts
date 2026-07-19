import { Translations, plural } from './types';

const L = 'en';

export const en: Translations = {
  commandOpenPicker: 'Open icon picker for current note',

  menuAddIcon: 'Add icon',
  menuChangeIcon: 'Change icon',
  menuRemoveIcon: 'Remove icon',

  menuAddPropertyIcon: 'Add property icon',
  menuChangePropertyIcon: 'Change property icon',
  menuRemovePropertyIcon: 'Remove property icon',

  menuPropertyIconInherited: 'Inherited from a parent folder',

  menuAddFolderIcon: 'Add folder icon',
  menuChangeFolderIcon: 'Change folder icon',
  menuRemoveFolderIcon: 'Remove folder icon',

  pickerSearchPlaceholder: 'Search emojis and icons…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Icons',
  pickerTabImage: 'Image',
  pickerRemove: 'Remove',
  pickerNoEmoji: 'No matching emoji found',
  pickerNoIcons: 'No matching icons found',
  pickerIconsHint: (shown, total) =>
    `Showing ${shown} of ${total} icons — type to search for more`,

  pickerUploadImage: 'Upload image',
  pickerDeleteImage: 'Delete image',
  pickerImageLoadError: 'Could not load that image.',
  cropZoomIn: 'Zoom in',
  cropZoomOut: 'Zoom out',
  cropApply: 'Crop & apply',
  cropCancel: 'Cancel',
  cropCornersSquare: 'Square corners',
  cropCornersRounded: 'Rounded corners',
  cropCornersCircle: 'Circle',

  categories: {
    smileys_people: 'Smileys & People',
    animals_nature: 'Animals & Nature',
    food_drink: 'Food & Drink',
    travel_places: 'Travel & Places',
    activities: 'Activities',
    objects: 'Objects',
    symbols: 'Symbols',
    flags: 'Flags',
  },

  placeholderAddIcon: 'Add icon',

  settingsFrontmatterKeyName: 'Frontmatter property key',
  settingsFrontmatterKeyDesc:
    'The YAML frontmatter property where the note icon is stored (e.g. icon: "🚀" or icon: "lucide-rocket").',
  settingsIconSizeName: 'Icon size',
  settingsIconSizeDesc:
    'Size of the icon displayed above the note title, in pixels.',
  settingsHoverName: 'Show "Add icon" button on hover only',
  settingsHoverDesc:
    'When enabled, the "Add icon" button above the note title stays hidden until you hover over the title area (desktop only).',
  settingsExplorerName: 'Show icons in file explorer',
  settingsExplorerDesc:
    'Display note and folder icons in the file explorer sidebar.',
  settingsTabsName: 'Show icons in tab headers',
  settingsTabsDesc: 'Display the note icons in the tab headers.',
  settingsHidePropName: 'Hide icon property on the page',
  settingsHidePropDesc:
    "Hide the icon frontmatter property from the note's Properties view, so it does not clutter the page.",
  settingsPropertyIconsHeading: 'Property icons',
  settingsPropertyIconsName: 'Show custom property icons',
  settingsPropertyIconsDesc:
    'Give frontmatter properties custom icons per folder. Right-click a property’s icon to set one. Mappings are stored in a hidden, hand-editable ".facet-settings.yaml" inside the folder.',
  settingsMergeAncestorsName: 'Inherit property icons from parent folders',
  settingsMergeAncestorsDesc:
    'When ON, a folder inherits property icons from its parent folders (a deeper folder overrides them, and the vault root acts as a global default). When OFF, only the note’s nearest folder with settings applies.',
  settingsMigrateName: 'Migrate existing notes when the key changes',
  settingsMigrateDesc:
    'When ON, renaming the property key above renames the property in every note that uses the old key (icon values are preserved). When OFF, the new key applies only to future changes and existing properties are left untouched.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'note currently uses',
      other: 'notes currently use',
    })} “${key}” and would be modified if you rename the key.`,
  settingsCustomImagesHeading: 'Custom images',
  settingsCleanupImagesName: 'Clean up unused images',
  settingsCleanupImagesDesc:
    'Delete uploaded icon images that are no longer referenced by any note or folder. Stored in a hidden folder inside your Obsidian config directory.',
  settingsCleanupImagesButton: 'Clean up',

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: renamed "${oldKey}" → "${newKey}" in ${count} ${plural(L, count, {
      one: 'file',
      other: 'files',
    })}.`,
  noticeCleanedImages: (count) =>
    `Facet Icons: removed ${count} unused ${plural(L, count, {
      one: 'image',
      other: 'images',
    })}.`,
};
