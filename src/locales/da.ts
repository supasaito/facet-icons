import { LocaleStrings, plural } from './types';

const L = 'da';

export const da: LocaleStrings = {
  commandOpenPicker: 'Åbn ikonvælgeren for den aktuelle note',

  menuAddIcon: 'Tilføj ikon',
  menuChangeIcon: 'Skift ikon',

  pickerSearchPlaceholder: 'Søg efter emojis og ikoner…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ikoner',
  pickerRemove: 'Fjern',
  pickerNoEmoji: 'Ingen matchende emojis fundet',
  pickerNoIcons: 'Ingen matchende ikoner fundet',
  pickerIconsHint: (shown, total) =>
    `${shown} af ${total} ikoner — skriv for at søge efter flere`,

  categories: {
    smileys_people: 'Smileys og mennesker',
    animals_nature: 'Dyr og natur',
    food_drink: 'Mad og drikke',
    travel_places: 'Rejser og steder',
    activities: 'Aktiviteter',
    objects: 'Objekter',
    symbols: 'Symboler',
    flags: 'Flag',
  },

  placeholderAddIcon: 'Tilføj ikon',

  settingsFrontmatterKeyName: 'Frontmatter-egenskabsnøgle',
  settingsFrontmatterKeyDesc:
    'Den YAML-frontmatter-egenskab, hvor noteikonet gemmes (f.eks. icon: "🚀" eller icon: "lucide-rocket").',
  settingsIconSizeName: 'Ikonstørrelse',
  settingsIconSizeDesc: 'Størrelsen på ikonet over notetitlen, i pixels.',
  settingsHoverName: 'Vis "Tilføj ikon" kun ved hover',
  settingsHoverDesc:
    'Når aktiveret, forbliver knappen "Tilføj ikon" over titlen skjult, indtil du fører musen over titelområdet (kun computer).',
  settingsExplorerName: 'Vis ikoner i filstifinderen',
  settingsExplorerDesc: 'Vis noteikonerne i filstifinderens sidepanel.',
  settingsTabsName: 'Vis ikoner i faneblade',
  settingsTabsDesc: 'Vis noteikonerne i fanebladenes titler.',
  settingsHidePropName: 'Skjul ikonegenskaben på siden',
  settingsHidePropDesc:
    'Skjuler ikonegenskaben i notens Egenskaber-visning, så siden ikke fyldes op.',
  settingsMigrateName: 'Migrer eksisterende noter, når nøglen ændres',
  settingsMigrateDesc:
    'Når TIL omdøber ændring af nøglen ovenfor egenskaben i alle noter, der bruger den gamle nøgle (ikonværdier bevares). Når FRA gælder den nye nøgle kun for fremtidige ændringer, og eksisterende egenskaber forbliver urørte.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'note bruger',
      other: 'noter bruger',
    })} i øjeblikket "${key}" og ${plural(L, count, {
      one: 'ville blive ændret',
      other: 'ville blive ændret',
    })}, hvis du omdøber nøglen.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: omdøbte "${oldKey}" → "${newKey}" i ${count} ${plural(L, count, {
      one: 'fil',
      other: 'filer',
    })}.`,

  pickerTabImage: 'Billede',
  pickerUploadImage: 'Upload billede',
  pickerDeleteImage: 'Slet billede',
  pickerImageLoadError: 'Kunne ikke indlæse det billede.',
  cropZoomIn: 'Zoom ind',
  cropZoomOut: 'Zoom ud',
  cropApply: 'Beskær og anvend',
  cropCancel: 'Annuller',
  cropCornersSquare: 'Skarpe hjørner',
  cropCornersRounded: 'Afrundede hjørner',
  cropCornersCircle: 'Cirkel',
  menuPropertyIconInherited: 'Arvet fra en overordnet mappe',
  settingsCustomImagesHeading: 'Brugerdefinerede billeder',
  settingsCleanupImagesName: 'Ryd op i ubrugte billeder',
  settingsCleanupImagesDesc:
    'Slet uploadede ikonbilleder, der ikke længere refereres af nogen note eller mappe. Gemmes i en skjult mappe i din Obsidian-konfigurationsmappe.',
  settingsCleanupImagesButton: 'Ryd op',
  noticeCleanedImages: (count) =>
    `Facet Icons: fjernede ${count} ${plural(L, count, {
      one: 'ubrugt billede',
      other: 'ubrugte billeder',
    })}.`,
  menuRemoveIcon: 'Fjern ikon',
  menuAddPropertyIcon: 'Tilføj egenskabsikon',
  menuChangePropertyIcon: 'Skift egenskabsikon',
  menuRemovePropertyIcon: 'Fjern egenskabsikon',
  menuAddFolderIcon: 'Tilføj mappeikon',
  menuChangeFolderIcon: 'Skift mappeikon',
  menuRemoveFolderIcon: 'Fjern mappeikon',
  settingsPropertyIconsHeading: 'Egenskabsikoner',
  settingsPropertyIconsName: 'Vis brugerdefinerede egenskabsikoner',
  settingsPropertyIconsDesc:
    'Giv frontmatter-egenskaber brugerdefinerede ikoner pr. mappe. Højreklik på en egenskabs ikon for at angive et. Tilknytninger gemmes i en skjult ".facet-settings.yaml", der kan redigeres manuelt, inde i mappen.',
  settingsMergeAncestorsName: 'Nedarv egenskabsikoner fra overordnede mapper',
  settingsMergeAncestorsDesc:
    'Når TIL nedarver en mappe egenskabsikoner fra sine overordnede mapper (en dybere mappe tilsidesætter dem, og boksens rod fungerer som en global standard). Når FRA gælder kun den nærmeste mappe med indstillinger for noten.',
};
