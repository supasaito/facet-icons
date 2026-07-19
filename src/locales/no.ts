import { LocaleStrings, plural } from './types';

const L = 'nb';

export const no: LocaleStrings = {
  commandOpenPicker: 'Åpne ikonvelgeren for gjeldende notat',

  menuAddIcon: 'Legg til ikon',
  menuChangeIcon: 'Endre ikon',

  pickerSearchPlaceholder: 'Søk etter emojier og ikoner…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ikoner',
  pickerRemove: 'Fjern',
  pickerNoEmoji: 'Ingen samsvarende emojier funnet',
  pickerNoIcons: 'Ingen samsvarende ikoner funnet',
  pickerIconsHint: (shown, total) =>
    `${shown} av ${total} ikoner — skriv for å søke etter flere`,

  categories: {
    smileys_people: 'Smilefjes og mennesker',
    animals_nature: 'Dyr og natur',
    food_drink: 'Mat og drikke',
    travel_places: 'Reiser og steder',
    activities: 'Aktiviteter',
    objects: 'Objekter',
    symbols: 'Symboler',
    flags: 'Flagg',
  },

  placeholderAddIcon: 'Legg til ikon',

  settingsFrontmatterKeyName: 'Frontmatter-egenskapsnøkkel',
  settingsFrontmatterKeyDesc:
    'YAML-frontmatter-egenskapen der notatikonet lagres (f.eks. icon: "🚀" eller icon: "lucide-rocket").',
  settingsIconSizeName: 'Ikonstørrelse',
  settingsIconSizeDesc: 'Størrelsen på ikonet over notattittelen, i piksler.',
  settingsHoverName: 'Vis «Legg til ikon» kun ved hovring',
  settingsHoverDesc:
    'Når aktivert, forblir «Legg til ikon»-knappen over tittelen skjult til du holder musen over tittelområdet (kun datamaskin).',
  settingsExplorerName: 'Vis ikoner i filutforskeren',
  settingsExplorerDesc: 'Vis notatikonene i filutforskerens sidepanel.',
  settingsTabsName: 'Vis ikoner i faner',
  settingsTabsDesc: 'Vis notatikonene i fanetitlene.',
  settingsHidePropName: 'Skjul ikonegenskapen på siden',
  settingsHidePropDesc:
    'Skjuler ikonegenskapen i notatets Egenskaper-visning, så siden ikke blir rotete.',
  settingsMigrateName: 'Migrer eksisterende notater når nøkkelen endres',
  settingsMigrateDesc:
    'Når PÅ vil endring av nøkkelen over gi nytt navn til egenskapen i alle notater som bruker den gamle nøkkelen (ikonverdier beholdes). Når AV gjelder den nye nøkkelen bare fremtidige endringer, og eksisterende egenskaper forblir urørt.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'notat bruker',
      other: 'notater bruker',
    })} for øyeblikket «${key}» og ${plural(L, count, {
      one: 'ville blitt endret',
      other: 'ville blitt endret',
    })} hvis du endrer navnet på nøkkelen.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: endret navn «${oldKey}» → «${newKey}» i ${count} ${plural(L, count, {
      one: 'fil',
      other: 'filer',
    })}.`,

  pickerTabImage: 'Bilde',
  pickerUploadImage: 'Last opp bilde',
  pickerDeleteImage: 'Slett bilde',
  pickerImageLoadError: 'Kunne ikke laste inn det bildet.',
  cropZoomIn: 'Zoom inn',
  cropZoomOut: 'Zoom ut',
  cropApply: 'Beskjær og bruk',
  cropCancel: 'Avbryt',
  cropCornersSquare: 'Skarpe hjørner',
  cropCornersRounded: 'Avrundede hjørner',
  cropCornersCircle: 'Sirkel',
  menuPropertyIconInherited: 'Arvet fra en overordnet mappe',
  settingsCustomImagesHeading: 'Egendefinerte bilder',
  settingsCleanupImagesName: 'Rydd opp i ubrukte bilder',
  settingsCleanupImagesDesc:
    'Slett opplastede ikonbilder som ikke lenger refereres av noe notat eller mappe. Lagres i en skjult mappe i Obsidian-konfigurasjonskatalogen din.',
  settingsCleanupImagesButton: 'Rydd opp',
  noticeCleanedImages: (count) =>
    `Facet Icons: fjernet ${count} ${plural(L, count, {
      one: 'ubrukt bilde',
      other: 'ubrukte bilder',
    })}.`,
  menuRemoveIcon: 'Fjern ikon',
  menuAddPropertyIcon: 'Legg til egenskapsikon',
  menuChangePropertyIcon: 'Endre egenskapsikon',
  menuRemovePropertyIcon: 'Fjern egenskapsikon',
  menuAddFolderIcon: 'Legg til mappeikon',
  menuChangeFolderIcon: 'Endre mappeikon',
  menuRemoveFolderIcon: 'Fjern mappeikon',
  settingsPropertyIconsHeading: 'Egenskapsikoner',
  settingsPropertyIconsName: 'Vis egendefinerte egenskapsikoner',
  settingsPropertyIconsDesc:
    'Gi frontmatter-egenskaper egendefinerte ikoner per mappe. Høyreklikk på en egenskaps ikon for å angi en. Tilordninger lagres i en skjult ".facet-settings.yaml" som kan redigeres manuelt, inne i mappen.',
  settingsMergeAncestorsName: 'Arv egenskapsikoner fra overordnede mapper',
  settingsMergeAncestorsDesc:
    'Når PÅ arver en mappe egenskapsikoner fra sine overordnede mapper (en dypere mappe overstyrer dem, og hvelvets rot fungerer som en global standard). Når AV gjelder bare den nærmeste mappen med innstillinger for notatet.',
};
