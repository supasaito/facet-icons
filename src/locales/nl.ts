import { LocaleStrings, plural } from './types';

const L = 'nl';

export const nl: LocaleStrings = {
  commandOpenPicker: 'Pictogramkiezer openen voor huidige notitie',

  menuAddIcon: 'Pictogram toevoegen',
  menuChangeIcon: 'Pictogram wijzigen',

  pickerSearchPlaceholder: "Emoji's en pictogrammen zoeken…",
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Pictogrammen',
  pickerRemove: 'Verwijderen',
  pickerNoEmoji: 'Geen overeenkomende emoji gevonden',
  pickerNoIcons: 'Geen overeenkomende pictogrammen gevonden',
  pickerIconsHint: (shown, total) =>
    `${shown} van ${total} pictogrammen — typ om meer te zoeken`,

  categories: {
    smileys_people: 'Smileys en mensen',
    animals_nature: 'Dieren en natuur',
    food_drink: 'Eten en drinken',
    travel_places: 'Reizen en plaatsen',
    activities: 'Activiteiten',
    objects: 'Objecten',
    symbols: 'Symbolen',
    flags: 'Vlaggen',
  },

  placeholderAddIcon: 'Pictogram toevoegen',

  settingsFrontmatterKeyName: 'Frontmatter-eigenschapsleutel',
  settingsFrontmatterKeyDesc:
    'De YAML-frontmatter-eigenschap waarin het notitiepictogram wordt opgeslagen (bijv. icon: "🚀" of icon: "lucide-rocket").',
  settingsIconSizeName: 'Pictogramgrootte',
  settingsIconSizeDesc: 'Grootte van het pictogram boven de notitietitel, in pixels.',
  settingsHoverName: 'Toon "Pictogram toevoegen" alleen bij hover',
  settingsHoverDesc:
    'Indien ingeschakeld blijft de knop "Pictogram toevoegen" boven de titel verborgen totdat je met de muis over het titelgebied gaat (alleen desktop).',
  settingsExplorerName: 'Pictogrammen tonen in de bestandsverkenner',
  settingsExplorerDesc: 'Toon de notitiepictogrammen in de zijbalk van de bestandsverkenner.',
  settingsTabsName: 'Pictogrammen tonen in tabbladen',
  settingsTabsDesc: 'Toon de notitiepictogrammen in de tabbladtitels.',
  settingsHidePropName: 'Pictogrameigenschap op de pagina verbergen',
  settingsHidePropDesc:
    'Verbergt de pictogrameigenschap in de eigenschappenweergave van de notitie, zodat de pagina overzichtelijk blijft.',
  settingsMigrateName: 'Bestaande notities migreren bij sleutelwijziging',
  settingsMigrateDesc:
    'Indien AAN hernoemt het wijzigen van de sleutel hierboven de eigenschap in elke notitie die de oude sleutel gebruikt (pictogramwaarden blijven behouden). Indien UIT geldt de nieuwe sleutel alleen voor toekomstige wijzigingen en blijven bestaande eigenschappen ongemoeid.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'notitie gebruikt',
      other: 'notities gebruiken',
    })} momenteel "${key}" en ${plural(L, count, {
      one: 'zou worden gewijzigd',
      other: 'zouden worden gewijzigd',
    })} als je de sleutel hernoemt.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: "${oldKey}" → "${newKey}" hernoemd in ${count} ${plural(L, count, {
      one: 'bestand',
      other: 'bestanden',
    })}.`,

  pickerTabImage: 'Afbeelding',
  pickerUploadImage: 'Afbeelding uploaden',
  pickerDeleteImage: 'Afbeelding verwijderen',
  pickerImageLoadError: 'Kan die afbeelding niet laden.',
  cropZoomIn: 'Inzoomen',
  cropZoomOut: 'Uitzoomen',
  cropApply: 'Bijsnijden en toepassen',
  cropCancel: 'Annuleren',
  cropCornersSquare: 'Rechte hoeken',
  cropCornersRounded: 'Afgeronde hoeken',
  cropCornersCircle: 'Cirkel',
  menuPropertyIconInherited: 'Overgenomen van een bovenliggende map',
  settingsCustomImagesHeading: 'Aangepaste afbeeldingen',
  settingsCleanupImagesName: 'Ongebruikte afbeeldingen opschonen',
  settingsCleanupImagesDesc:
    'Geüploade pictogramafbeeldingen verwijderen die niet meer worden gebruikt door een notitie of map. Ze worden opgeslagen in een verborgen map in je Obsidian-configuratiemap.',
  settingsCleanupImagesButton: 'Opschonen',
  noticeCleanedImages: (count) =>
    `Facet Icons: ${count} ongebruikte ${plural(L, count, {
      one: 'afbeelding',
      other: 'afbeeldingen',
    })} verwijderd.`,
  menuRemoveIcon: 'Pictogram verwijderen',
  menuAddPropertyIcon: 'Eigenschapspictogram toevoegen',
  menuChangePropertyIcon: 'Eigenschapspictogram wijzigen',
  menuRemovePropertyIcon: 'Eigenschapspictogram verwijderen',
  menuAddFolderIcon: 'Mappictogram toevoegen',
  menuChangeFolderIcon: 'Mappictogram wijzigen',
  menuRemoveFolderIcon: 'Mappictogram verwijderen',
  settingsPropertyIconsHeading: 'Eigenschapspictogrammen',
  settingsPropertyIconsName: 'Aangepaste eigenschapspictogrammen tonen',
  settingsPropertyIconsDesc:
    'Geef frontmatter-eigenschappen per map aangepaste pictogrammen. Klik met de rechtermuisknop op het pictogram van een eigenschap om er een in te stellen. De koppelingen worden opgeslagen in een verborgen, met de hand bewerkbaar bestand ".facet-settings.yaml" in de map.',
  settingsMergeAncestorsName: 'Eigenschapspictogrammen overnemen van bovenliggende mappen',
  settingsMergeAncestorsDesc:
    'Indien AAN neemt een map de eigenschapspictogrammen over van zijn bovenliggende mappen (een diepere map overschrijft ze, en de kluis-hoofdmap fungeert als globale standaard). Indien UIT geldt alleen de dichtstbijzijnde map van de notitie met instellingen.',
};
