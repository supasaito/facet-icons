import { LocaleStrings, plural } from './types';

const L = 'fi';

export const fi: LocaleStrings = {
  commandOpenPicker: 'Avaa kuvakevalitsin nykyiselle muistiinpanolle',

  menuAddIcon: 'Lisää kuvake',
  menuChangeIcon: 'Vaihda kuvake',

  pickerSearchPlaceholder: 'Hae emojeja ja kuvakkeita…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Kuvakkeet',
  pickerRemove: 'Poista',
  pickerNoEmoji: 'Vastaavia emojeja ei löytynyt',
  pickerNoIcons: 'Vastaavia kuvakkeita ei löytynyt',
  pickerIconsHint: (shown, total) =>
    `${shown}/${total} kuvaketta — kirjoita hakeaksesi lisää`,

  categories: {
    smileys_people: 'Hymiöt ja ihmiset',
    animals_nature: 'Eläimet ja luonto',
    food_drink: 'Ruoka ja juoma',
    travel_places: 'Matkailu ja paikat',
    activities: 'Aktiviteetit',
    objects: 'Esineet',
    symbols: 'Symbolit',
    flags: 'Liput',
  },

  placeholderAddIcon: 'Lisää kuvake',

  settingsFrontmatterKeyName: 'Frontmatter-ominaisuuden avain',
  settingsFrontmatterKeyDesc:
    'YAML-frontmatter-ominaisuus, johon muistiinpanon kuvake tallennetaan (esim. icon: "🚀" tai icon: "lucide-rocket").',
  settingsIconSizeName: 'Kuvakkeen koko',
  settingsIconSizeDesc: 'Muistiinpanon otsikon yläpuolella näkyvän kuvakkeen koko pikseleinä.',
  settingsHoverName: 'Näytä "Lisää kuvake" vain osoittaessa',
  settingsHoverDesc:
    'Kun käytössä, otsikon yläpuolella oleva "Lisää kuvake" -painike pysyy piilossa, kunnes viet osoittimen otsikkoalueen päälle (vain tietokone).',
  settingsExplorerName: 'Näytä kuvakkeet tiedostoselaimessa',
  settingsExplorerDesc: 'Näytä muistiinpanojen kuvakkeet tiedostoselaimen sivupalkissa.',
  settingsTabsName: 'Näytä kuvakkeet välilehdissä',
  settingsTabsDesc: 'Näytä muistiinpanojen kuvakkeet välilehtien otsikoissa.',
  settingsHidePropName: 'Piilota kuvakeominaisuus sivulta',
  settingsHidePropDesc:
    'Piilottaa kuvakeominaisuuden muistiinpanon Ominaisuudet-näkymästä, jotta sivu pysyy siistinä.',
  settingsMigrateName: 'Siirrä olemassa olevat muistiinpanot avaimen vaihtuessa',
  settingsMigrateDesc:
    'Kun PÄÄLLÄ, avaimen uudelleennimeäminen yllä nimeää ominaisuuden uudelleen kaikissa muistiinpanoissa, jotka käyttävät vanhaa avainta (kuvakearvot säilytetään). Kun POIS, uusi avain koskee vain tulevia muutoksia, eikä olemassa oleviin ominaisuuksiin kosketa.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'muistiinpano käyttää',
      other: 'muistiinpanoa käyttää',
    })} tällä hetkellä avainta "${key}", ja ${plural(L, count, {
      one: 'se muuttuu',
      other: 'ne muuttuvat',
    })}, jos nimeät avaimen uudelleen.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: nimettiin "${oldKey}" → "${newKey}" ${count} ${plural(L, count, {
      one: 'tiedostossa',
      other: 'tiedostossa',
    })}.`,

  pickerTabImage: 'Kuva',
  pickerUploadImage: 'Lataa kuva',
  pickerDeleteImage: 'Poista kuva',
  pickerImageLoadError: 'Kuvaa ei voitu ladata.',
  cropZoomIn: 'Lähennä',
  cropZoomOut: 'Loitonna',
  cropApply: 'Rajaa ja käytä',
  cropCancel: 'Peruuta',
  cropCornersSquare: 'Terävät kulmat',
  cropCornersRounded: 'Pyöristetyt kulmat',
  cropCornersCircle: 'Ympyrä',
  menuPropertyIconInherited: 'Peritty yläkansiosta',
  settingsCustomImagesHeading: 'Mukautetut kuvat',
  settingsCleanupImagesName: 'Siivoa käyttämättömät kuvat',
  settingsCleanupImagesDesc:
    'Poista ladatut kuvakekuvat, joihin ei enää viitata mistään muistiinpanosta tai kansiosta. Tallennetaan piilotettuun kansioon Obsidianin asetushakemistossa.',
  settingsCleanupImagesButton: 'Siivoa',
  noticeCleanedImages: (count) =>
    `Facet Icons: poistettiin ${count} ${plural(L, count, {
      one: 'käyttämätön kuva',
      other: 'käyttämätöntä kuvaa',
    })}.`,
  menuRemoveIcon: 'Poista kuvake',
  menuAddPropertyIcon: 'Lisää ominaisuuden kuvake',
  menuChangePropertyIcon: 'Vaihda ominaisuuden kuvake',
  menuRemovePropertyIcon: 'Poista ominaisuuden kuvake',
  menuAddFolderIcon: 'Lisää kansion kuvake',
  menuChangeFolderIcon: 'Vaihda kansion kuvake',
  menuRemoveFolderIcon: 'Poista kansion kuvake',
  settingsPropertyIconsHeading: 'Ominaisuuksien kuvakkeet',
  settingsPropertyIconsName: 'Näytä mukautetut ominaisuuksien kuvakkeet',
  settingsPropertyIconsDesc:
    'Anna frontmatter-ominaisuuksille mukautetut kuvakkeet kansiokohtaisesti. Napsauta ominaisuuden kuvaketta hiiren oikealla painikkeella asettaaksesi sen. Määritykset tallennetaan piilotettuun, käsin muokattavaan ".facet-settings.yaml"-tiedostoon kansion sisällä.',
  settingsMergeAncestorsName: 'Peri ominaisuuksien kuvakkeet yläkansioista',
  settingsMergeAncestorsDesc:
    'Kun PÄÄLLÄ, kansio perii ominaisuuksien kuvakkeet yläkansioistaan (syvempi kansio korvaa ne, ja holvin juuri toimii globaalina oletuksena). Kun POIS, käytetään vain muistiinpanoa lähinnä olevaa kansiota, jolla on asetukset.',
};
