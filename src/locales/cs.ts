import { LocaleStrings, plural } from './types';

const L = 'cs';

export const cs: LocaleStrings = {
  commandOpenPicker: 'Otevřít výběr ikony pro aktuální poznámku',

  menuAddIcon: 'Přidat ikonu',
  menuChangeIcon: 'Změnit ikonu',

  pickerSearchPlaceholder: 'Hledat emoji a ikony…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ikony',
  pickerRemove: 'Odebrat',
  pickerNoEmoji: 'Nenalezena žádná odpovídající emoji',
  pickerNoIcons: 'Nenalezeny žádné odpovídající ikony',
  pickerIconsHint: (shown, total) =>
    `${shown} z ${total} ikon — pište pro vyhledání dalších`,

  categories: {
    smileys_people: 'Smajlíci a lidé',
    animals_nature: 'Zvířata a příroda',
    food_drink: 'Jídlo a pití',
    travel_places: 'Cestování a místa',
    activities: 'Aktivity',
    objects: 'Objekty',
    symbols: 'Symboly',
    flags: 'Vlajky',
  },

  placeholderAddIcon: 'Přidat ikonu',

  settingsFrontmatterKeyName: 'Klíč vlastnosti frontmatter',
  settingsFrontmatterKeyDesc:
    'Vlastnost YAML frontmatter, kde je uložena ikona poznámky (např. icon: "🚀" nebo icon: "lucide-rocket").',
  settingsIconSizeName: 'Velikost ikony',
  settingsIconSizeDesc: 'Velikost ikony zobrazené nad názvem poznámky, v pixelech.',
  settingsHoverName: 'Zobrazit tlačítko „Přidat ikonu“ jen při najetí',
  settingsHoverDesc:
    'Když je zapnuto, tlačítko „Přidat ikonu“ nad názvem zůstává skryté, dokud nenajedete kurzorem na oblast názvu (pouze počítač).',
  settingsExplorerName: 'Zobrazovat ikony v průzkumníku souborů',
  settingsExplorerDesc: 'Zobrazovat ikony poznámek v postranním panelu souborů.',
  settingsTabsName: 'Zobrazovat ikony v záložkách',
  settingsTabsDesc: 'Zobrazovat ikony poznámek v názvech záložek.',
  settingsHidePropName: 'Skrýt vlastnost ikony na stránce',
  settingsHidePropDesc:
    'Skryje vlastnost ikony ze zobrazení Vlastnosti poznámky, aby nezahlcovala stránku.',
  settingsMigrateName: 'Migrovat existující poznámky při změně klíče',
  settingsMigrateDesc:
    'Když je ZAPNUTO, přejmenování klíče výše přejmenuje vlastnost v každé poznámce, která používá starý klíč (hodnoty ikon jsou zachovány). Když je VYPNUTO, nový klíč platí jen pro budoucí změny a existující vlastnosti zůstanou nedotčené.',
  settingsMigrateWarning: (count, key) =>
    `⚠ „${key}“ ${plural(L, count, {
      one: 'používá',
      few: 'používají',
      many: 'používá',
      other: 'používá',
    })} nyní ${count} ${plural(L, count, {
      one: 'poznámka',
      few: 'poznámky',
      many: 'poznámky',
      other: 'poznámek',
    })}, ${plural(L, count, {
      one: 'která bude při přejmenování klíče změněna',
      few: 'které budou při přejmenování klíče změněny',
      many: 'které budou při přejmenování klíče změněny',
      other: 'které budou při přejmenování klíče změněny',
    })}.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: přejmenováno „${oldKey}“ → „${newKey}“ v ${count} ${plural(L, count, {
      one: 'souboru',
      few: 'souborech',
      many: 'souboru',
      other: 'souborech',
    })}.`,

  pickerTabImage: 'Obrázek',
  pickerUploadImage: 'Nahrát obrázek',
  pickerDeleteImage: 'Odstranit obrázek',
  pickerImageLoadError: 'Tento obrázek se nepodařilo načíst.',
  cropZoomIn: 'Přiblížit',
  cropZoomOut: 'Oddálit',
  cropApply: 'Oříznout a použít',
  cropCancel: 'Zrušit',
  cropCornersSquare: 'Ostré rohy',
  cropCornersRounded: 'Zaoblené rohy',
  cropCornersCircle: 'Kruh',
  menuPropertyIconInherited: 'Zděděno z nadřazené složky',
  settingsCustomImagesHeading: 'Vlastní obrázky',
  settingsCleanupImagesName: 'Vyčistit nepoužívané obrázky',
  settingsCleanupImagesDesc:
    'Odstraní nahrané obrázky ikon, na které se již neodkazuje žádná poznámka ani složka. Uloženo ve skryté složce v konfiguračním adresáři Obsidianu.',
  settingsCleanupImagesButton: 'Vyčistit',
  noticeCleanedImages: (count) =>
    `Facet Icons: odstraněno ${count} ${plural(L, count, {
      one: 'nepoužívaný obrázek',
      few: 'nepoužívané obrázky',
      many: 'nepoužívaných obrázků',
      other: 'nepoužívaných obrázků',
    })}.`,
  menuRemoveIcon: 'Odebrat ikonu',
  menuAddPropertyIcon: 'Přidat ikonu vlastnosti',
  menuChangePropertyIcon: 'Změnit ikonu vlastnosti',
  menuRemovePropertyIcon: 'Odebrat ikonu vlastnosti',
  menuAddFolderIcon: 'Přidat ikonu složky',
  menuChangeFolderIcon: 'Změnit ikonu složky',
  menuRemoveFolderIcon: 'Odebrat ikonu složky',
  settingsPropertyIconsHeading: 'Ikony vlastností',
  settingsPropertyIconsName: 'Zobrazit vlastní ikony vlastností',
  settingsPropertyIconsDesc:
    'Přiřaďte vlastnostem frontmatter vlastní ikony pro jednotlivé složky. Klikněte pravým tlačítkem na ikonu vlastnosti a nastavte ji. Mapování se ukládají do skrytého souboru ".facet-settings.yaml" uvnitř složky, který lze upravovat ručně.',
  settingsMergeAncestorsName: 'Dědit ikony vlastností z nadřazených složek',
  settingsMergeAncestorsDesc:
    'Když je ZAPNUTO, složka dědí ikony vlastností ze svých nadřazených složek (hlubší složka je přepíše a kořen trezoru funguje jako globální výchozí hodnota). Když je VYPNUTO, použije se pouze nejbližší složka poznámky s nastavením.',
};
