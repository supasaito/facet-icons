import { LocaleStrings, plural } from './types';

const L = 'pl';

export const pl: LocaleStrings = {
  commandOpenPicker: 'Otwórz wybór ikony dla bieżącej notatki',

  menuAddIcon: 'Dodaj ikonę',
  menuChangeIcon: 'Zmień ikonę',

  pickerSearchPlaceholder: 'Szukaj emoji i ikon…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ikony',
  pickerRemove: 'Usuń',
  pickerNoEmoji: 'Nie znaleziono pasujących emoji',
  pickerNoIcons: 'Nie znaleziono pasujących ikon',
  pickerIconsHint: (shown, total) =>
    `${shown} z ${total} ikon — zacznij pisać, aby wyszukać więcej`,

  categories: {
    smileys_people: 'Buźki i ludzie',
    animals_nature: 'Zwierzęta i natura',
    food_drink: 'Jedzenie i napoje',
    travel_places: 'Podróże i miejsca',
    activities: 'Aktywności',
    objects: 'Obiekty',
    symbols: 'Symbole',
    flags: 'Flagi',
  },

  placeholderAddIcon: 'Dodaj ikonę',

  settingsFrontmatterKeyName: 'Klucz właściwości frontmatter',
  settingsFrontmatterKeyDesc:
    'Właściwość YAML frontmatter, w której przechowywana jest ikona notatki (np. icon: "🚀" lub icon: "lucide-rocket").',
  settingsIconSizeName: 'Rozmiar ikony',
  settingsIconSizeDesc: 'Rozmiar ikony wyświetlanej nad tytułem notatki, w pikselach.',
  settingsHoverName: 'Pokaż przycisk „Dodaj ikonę” tylko po najechaniu',
  settingsHoverDesc:
    'Gdy włączone, przycisk „Dodaj ikonę” nad tytułem pozostaje ukryty, dopóki nie najedziesz kursorem na obszar tytułu (tylko komputer).',
  settingsExplorerName: 'Pokaż ikony w eksploratorze plików',
  settingsExplorerDesc: 'Wyświetlaj ikony notatek na pasku bocznym eksploratora plików.',
  settingsTabsName: 'Pokaż ikony w kartach',
  settingsTabsDesc: 'Wyświetlaj ikony notatek w tytułach kart.',
  settingsHidePropName: 'Ukryj właściwość ikony na stronie',
  settingsHidePropDesc:
    'Ukrywa właściwość ikony w widoku Właściwości notatki, aby nie zaśmiecała strony.',
  settingsMigrateName: 'Migruj istniejące notatki przy zmianie klucza',
  settingsMigrateDesc:
    'Gdy WŁĄCZONE, zmiana nazwy klucza powyżej zmienia nazwę właściwości w każdej notatce używającej starego klucza (wartości ikon są zachowywane). Gdy WYŁĄCZONE, nowy klucz dotyczy tylko przyszłych zmian, a istniejące właściwości pozostają nietknięte.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'notatka używa',
      few: 'notatki używają',
      many: 'notatek używa',
      other: 'notatek używa',
    })} obecnie „${key}” i ${plural(L, count, {
      one: 'zostanie zmieniona',
      few: 'zostaną zmienione',
      many: 'zostanie zmienionych',
      other: 'zostanie zmienionych',
    })} po zmianie nazwy klucza.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: zmieniono „${oldKey}” → „${newKey}” w ${count} ${plural(L, count, {
      one: 'pliku',
      few: 'plikach',
      many: 'plikach',
      other: 'plikach',
    })}.`,

  pickerTabImage: 'Obraz',
  pickerUploadImage: 'Prześlij obraz',
  pickerDeleteImage: 'Usuń obraz',
  pickerImageLoadError: 'Nie udało się załadować tego obrazu.',
  cropZoomIn: 'Powiększ',
  cropZoomOut: 'Pomniejsz',
  cropApply: 'Przytnij i zastosuj',
  cropCancel: 'Anuluj',
  cropCornersSquare: 'Proste rogi',
  cropCornersRounded: 'Zaokrąglone rogi',
  cropCornersCircle: 'Koło',
  menuPropertyIconInherited: 'Odziedziczone z folderu nadrzędnego',
  settingsCustomImagesHeading: 'Obrazy niestandardowe',
  settingsCleanupImagesName: 'Wyczyść nieużywane obrazy',
  settingsCleanupImagesDesc:
    'Usuwa przesłane obrazy ikon, do których nie odwołuje się już żadna notatka ani folder. Przechowywane w ukrytym folderze w katalogu konfiguracyjnym Obsidian.',
  settingsCleanupImagesButton: 'Wyczyść',
  noticeCleanedImages: (count) =>
    `Facet Icons: usunięto ${count} ${plural(L, count, {
      one: 'nieużywany obraz',
      few: 'nieużywane obrazy',
      many: 'nieużywanych obrazów',
      other: 'nieużywanych obrazów',
    })}.`,
  menuRemoveIcon: 'Usuń ikonę',
  menuAddPropertyIcon: 'Dodaj ikonę właściwości',
  menuChangePropertyIcon: 'Zmień ikonę właściwości',
  menuRemovePropertyIcon: 'Usuń ikonę właściwości',
  menuAddFolderIcon: 'Dodaj ikonę folderu',
  menuChangeFolderIcon: 'Zmień ikonę folderu',
  menuRemoveFolderIcon: 'Usuń ikonę folderu',
  settingsPropertyIconsHeading: 'Ikony właściwości',
  settingsPropertyIconsName: 'Pokaż niestandardowe ikony właściwości',
  settingsPropertyIconsDesc:
    'Nadaj właściwościom frontmatter niestandardowe ikony dla poszczególnych folderów. Kliknij prawym przyciskiem myszy ikonę właściwości, aby ją ustawić. Mapowania są przechowywane w ukrytym, edytowalnym ręcznie pliku ".facet-settings.yaml" wewnątrz folderu.',
  settingsMergeAncestorsName: 'Dziedzicz ikony właściwości z folderów nadrzędnych',
  settingsMergeAncestorsDesc:
    'Gdy WŁĄCZONE, folder dziedziczy ikony właściwości ze swoich folderów nadrzędnych (głębszy folder je zastępuje, a katalog główny skarbca działa jako domyślne ustawienie globalne). Gdy WYŁĄCZONE, stosowany jest tylko najbliższy folder notatki z ustawieniami.',
};
