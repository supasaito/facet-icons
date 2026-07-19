import { LocaleStrings, plural } from './types';

const L = 'de';

export const de: LocaleStrings = {
  commandOpenPicker: 'Symbolauswahl für aktuelle Notiz öffnen',

  menuAddIcon: 'Symbol hinzufügen',
  menuChangeIcon: 'Symbol ändern',

  pickerSearchPlaceholder: 'Emojis und Symbole suchen…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Symbole',
  pickerRemove: 'Entfernen',
  pickerNoEmoji: 'Keine passenden Emojis gefunden',
  pickerNoIcons: 'Keine passenden Symbole gefunden',
  pickerIconsHint: (shown, total) =>
    `${shown} von ${total} Symbolen — tippen, um weitere zu suchen`,

  categories: {
    smileys_people: 'Smileys & Menschen',
    animals_nature: 'Tiere & Natur',
    food_drink: 'Essen & Trinken',
    travel_places: 'Reisen & Orte',
    activities: 'Aktivitäten',
    objects: 'Objekte',
    symbols: 'Symbole',
    flags: 'Flaggen',
  },

  placeholderAddIcon: 'Symbol hinzufügen',

  settingsFrontmatterKeyName: 'Frontmatter-Eigenschaft',
  settingsFrontmatterKeyDesc:
    'Die YAML-Frontmatter-Eigenschaft, in der das Notizsymbol gespeichert wird (z. B. icon: "🚀" oder icon: "lucide-rocket").',
  settingsIconSizeName: 'Symbolgröße',
  settingsIconSizeDesc:
    'Größe des Symbols über dem Notiztitel, in Pixeln.',
  settingsHoverName: '„Symbol hinzufügen“ nur beim Überfahren anzeigen',
  settingsHoverDesc:
    'Wenn aktiviert, bleibt die Schaltfläche „Symbol hinzufügen“ über dem Titel verborgen, bis der Mauszeiger über den Titelbereich fährt (nur Desktop).',
  settingsExplorerName: 'Symbole im Datei-Explorer anzeigen',
  settingsExplorerDesc: 'Notizsymbole in der Datei-Explorer-Seitenleiste anzeigen.',
  settingsTabsName: 'Symbole in Tab-Titeln anzeigen',
  settingsTabsDesc: 'Notizsymbole in den Tab-Titeln anzeigen.',
  settingsHidePropName: 'Symboleigenschaft auf der Seite ausblenden',
  settingsHidePropDesc:
    'Blendet die Symboleigenschaft in der Eigenschaften-Ansicht der Notiz aus, damit die Seite übersichtlich bleibt.',
  settingsMigrateName: 'Bestehende Notizen bei Schlüsseländerung migrieren',
  settingsMigrateDesc:
    'Wenn EIN, benennt das Umbenennen des Schlüssels oben die Eigenschaft in jeder Notiz um, die den alten Schlüssel verwendet (Symbolwerte bleiben erhalten). Wenn AUS, gilt der neue Schlüssel nur für künftige Änderungen und bestehende Eigenschaften bleiben unangetastet.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'Notiz verwendet',
      other: 'Notizen verwenden',
    })} derzeit „${key}“ und ${plural(L, count, {
      one: 'würde',
      other: 'würden',
    })} beim Umbenennen des Schlüssels geändert.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: „${oldKey}“ → „${newKey}“ in ${count} ${plural(L, count, {
      one: 'Datei',
      other: 'Dateien',
    })} umbenannt.`,

  pickerTabImage: 'Bild',
  pickerUploadImage: 'Bild hochladen',
  pickerDeleteImage: 'Bild löschen',
  pickerImageLoadError: 'Dieses Bild konnte nicht geladen werden.',
  cropZoomIn: 'Vergrößern',
  cropZoomOut: 'Verkleinern',
  cropApply: 'Zuschneiden & anwenden',
  cropCancel: 'Abbrechen',
  cropCornersSquare: 'Eckig',
  cropCornersRounded: 'Abgerundet',
  cropCornersCircle: 'Kreis',
  menuPropertyIconInherited: 'Von einem übergeordneten Ordner geerbt',
  settingsCustomImagesHeading: 'Eigene Bilder',
  settingsCleanupImagesName: 'Ungenutzte Bilder bereinigen',
  settingsCleanupImagesDesc:
    'Hochgeladene Symbolbilder löschen, die von keiner Notiz oder keinem Ordner mehr referenziert werden. Sie werden in einem versteckten Ordner in deinem Obsidian-Konfigurationsverzeichnis gespeichert.',
  settingsCleanupImagesButton: 'Bereinigen',
  noticeCleanedImages: (count) =>
    `Facet Icons: ${count} ungenutzte ${plural(L, count, {
      one: 'Bild',
      other: 'Bilder',
    })} entfernt.`,
  menuRemoveIcon: 'Symbol entfernen',
  menuAddPropertyIcon: 'Eigenschaftssymbol hinzufügen',
  menuChangePropertyIcon: 'Eigenschaftssymbol ändern',
  menuRemovePropertyIcon: 'Eigenschaftssymbol entfernen',
  menuAddFolderIcon: 'Ordnersymbol hinzufügen',
  menuChangeFolderIcon: 'Ordnersymbol ändern',
  menuRemoveFolderIcon: 'Ordnersymbol entfernen',
  settingsPropertyIconsHeading: 'Eigenschaftssymbole',
  settingsPropertyIconsName: 'Eigene Eigenschaftssymbole anzeigen',
  settingsPropertyIconsDesc:
    'Gib Frontmatter-Eigenschaften pro Ordner eigene Symbole. Klicke mit der rechten Maustaste auf das Symbol einer Eigenschaft, um eines festzulegen. Die Zuordnungen werden in einer versteckten, von Hand bearbeitbaren ".facet-settings.yaml" im Ordner gespeichert.',
  settingsMergeAncestorsName: 'Eigenschaftssymbole von übergeordneten Ordnern erben',
  settingsMergeAncestorsDesc:
    'Wenn EIN, erbt ein Ordner die Eigenschaftssymbole von seinen übergeordneten Ordnern (ein tieferer Ordner überschreibt sie, und das Vault-Stammverzeichnis dient als globale Vorgabe). Wenn AUS, gilt nur der nächstgelegene Ordner der Notiz mit Einstellungen.',
};
