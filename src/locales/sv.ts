import { LocaleStrings, plural } from './types';

const L = 'sv';

export const sv: LocaleStrings = {
  commandOpenPicker: 'Öppna ikonväljaren för aktuell anteckning',

  menuAddIcon: 'Lägg till ikon',
  menuChangeIcon: 'Ändra ikon',

  pickerSearchPlaceholder: 'Sök emojier och ikoner…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ikoner',
  pickerRemove: 'Ta bort',
  pickerNoEmoji: 'Inga matchande emojier hittades',
  pickerNoIcons: 'Inga matchande ikoner hittades',
  pickerIconsHint: (shown, total) =>
    `${shown} av ${total} ikoner — skriv för att söka fler`,

  categories: {
    smileys_people: 'Smileys och personer',
    animals_nature: 'Djur och natur',
    food_drink: 'Mat och dryck',
    travel_places: 'Resor och platser',
    activities: 'Aktiviteter',
    objects: 'Objekt',
    symbols: 'Symboler',
    flags: 'Flaggor',
  },

  placeholderAddIcon: 'Lägg till ikon',

  settingsFrontmatterKeyName: 'Frontmatter-egenskapsnyckel',
  settingsFrontmatterKeyDesc:
    'Den YAML-frontmatter-egenskap där anteckningsikonen lagras (t.ex. icon: "🚀" eller icon: "lucide-rocket").',
  settingsIconSizeName: 'Ikonstorlek',
  settingsIconSizeDesc: 'Storlek på ikonen ovanför anteckningstiteln, i pixlar.',
  settingsHoverName: 'Visa "Lägg till ikon" endast vid hovring',
  settingsHoverDesc:
    'När aktiverad hålls knappen "Lägg till ikon" ovanför titeln dold tills du för muspekaren över titelområdet (endast dator).',
  settingsExplorerName: 'Visa ikoner i filutforskaren',
  settingsExplorerDesc: 'Visa anteckningsikonerna i filutforskarens sidofält.',
  settingsTabsName: 'Visa ikoner i flikar',
  settingsTabsDesc: 'Visa anteckningsikonerna i flikrubrikerna.',
  settingsHidePropName: 'Dölj ikonegenskapen på sidan',
  settingsHidePropDesc:
    'Döljer ikonegenskapen i anteckningens Egenskaper-vy så att sidan inte belamras.',
  settingsMigrateName: 'Migrera befintliga anteckningar när nyckeln ändras',
  settingsMigrateDesc:
    'När PÅ byter namn på nyckeln ovan även namn på egenskapen i alla anteckningar som använder den gamla nyckeln (ikonvärden bevaras). När AV gäller den nya nyckeln endast framtida ändringar och befintliga egenskaper lämnas orörda.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'anteckning använder',
      other: 'anteckningar använder',
    })} för närvarande "${key}" och ${plural(L, count, {
      one: 'skulle ändras',
      other: 'skulle ändras',
    })} om du byter namn på nyckeln.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: bytte namn "${oldKey}" → "${newKey}" i ${count} ${plural(L, count, {
      one: 'fil',
      other: 'filer',
    })}.`,

  pickerTabImage: 'Bild',
  pickerUploadImage: 'Ladda upp bild',
  pickerDeleteImage: 'Ta bort bild',
  pickerImageLoadError: 'Det gick inte att läsa in den bilden.',
  cropZoomIn: 'Zooma in',
  cropZoomOut: 'Zooma ut',
  cropApply: 'Beskär och använd',
  cropCancel: 'Avbryt',
  cropCornersSquare: 'Raka hörn',
  cropCornersRounded: 'Rundade hörn',
  cropCornersCircle: 'Cirkel',
  menuPropertyIconInherited: 'Ärvd från en överordnad mapp',
  settingsCustomImagesHeading: 'Anpassade bilder',
  settingsCleanupImagesName: 'Rensa oanvända bilder',
  settingsCleanupImagesDesc:
    'Ta bort uppladdade ikonbilder som inte längre refereras av någon anteckning eller mapp. Lagras i en dold mapp i din Obsidian-konfigurationskatalog.',
  settingsCleanupImagesButton: 'Rensa',
  noticeCleanedImages: (count) =>
    `Facet Icons: tog bort ${count} ${plural(L, count, {
      one: 'oanvänd bild',
      other: 'oanvända bilder',
    })}.`,
  menuRemoveIcon: 'Ta bort ikon',
  menuAddPropertyIcon: 'Lägg till egenskapsikon',
  menuChangePropertyIcon: 'Ändra egenskapsikon',
  menuRemovePropertyIcon: 'Ta bort egenskapsikon',
  menuAddFolderIcon: 'Lägg till mappikon',
  menuChangeFolderIcon: 'Ändra mappikon',
  menuRemoveFolderIcon: 'Ta bort mappikon',
  settingsPropertyIconsHeading: 'Egenskapsikoner',
  settingsPropertyIconsName: 'Visa anpassade egenskapsikoner',
  settingsPropertyIconsDesc:
    'Ge frontmatter-egenskaper anpassade ikoner per mapp. Högerklicka på en egenskaps ikon för att ange en. Mappningar lagras i en dold, handredigerbar ".facet-settings.yaml" inuti mappen.',
  settingsMergeAncestorsName: 'Ärv egenskapsikoner från överordnade mappar',
  settingsMergeAncestorsDesc:
    'När PÅ ärver en mapp egenskapsikoner från sina överordnade mappar (en djupare mapp åsidosätter dem, och valvets rot fungerar som en global standard). När AV gäller endast den närmaste mappen med inställningar för anteckningen.',
};
