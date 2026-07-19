import { LocaleStrings, plural } from './types';

const L = 'ru';

export const ru: LocaleStrings = {
  commandOpenPicker: 'Открыть выбор иконки для текущей заметки',

  menuAddIcon: 'Добавить иконку',
  menuChangeIcon: 'Изменить иконку',
  menuRemoveIcon: 'Убрать иконку',

  menuAddPropertyIcon: 'Добавить иконку свойства',
  menuChangePropertyIcon: 'Изменить иконку свойства',
  menuRemovePropertyIcon: 'Убрать иконку свойства',
  menuPropertyIconInherited: 'Унаследовано от родительской папки',

  menuAddFolderIcon: 'Добавить иконку папки',
  menuChangeFolderIcon: 'Изменить иконку папки',
  menuRemoveFolderIcon: 'Убрать иконку папки',

  pickerSearchPlaceholder: 'Поиск эмодзи и иконок…',
  pickerTabEmoji: 'Эмодзи',
  pickerTabIcons: 'Иконки',
  pickerTabImage: 'Изображение',
  pickerRemove: 'Убрать',
  pickerNoEmoji: 'Подходящих эмодзи не найдено',
  pickerNoIcons: 'Подходящих иконок не найдено',
  pickerIconsHint: (shown, total) =>
    `Показано ${shown} из ${total} иконок — начните вводить для поиска`,

  pickerUploadImage: 'Загрузить изображение',
  pickerDeleteImage: 'Удалить изображение',
  pickerImageLoadError: 'Не удалось загрузить изображение.',
  cropZoomIn: 'Приблизить',
  cropZoomOut: 'Отдалить',
  cropApply: 'Обрезать и применить',
  cropCancel: 'Отмена',
  cropCornersSquare: 'Прямые углы',
  cropCornersRounded: 'Скруглённые углы',
  cropCornersCircle: 'Круг',

  categories: {
    smileys_people: 'Смайлы и люди',
    animals_nature: 'Животные и природа',
    food_drink: 'Еда и напитки',
    travel_places: 'Путешествия и места',
    activities: 'Активности',
    objects: 'Объекты',
    symbols: 'Символы',
    flags: 'Флаги',
  },

  placeholderAddIcon: 'Добавить иконку',

  settingsFrontmatterKeyName: 'Ключ свойства во frontmatter',
  settingsFrontmatterKeyDesc:
    'Свойство YAML-frontmatter, в котором хранится иконка заметки (например, icon: "🚀" или icon: "lucide-rocket").',
  settingsIconSizeName: 'Размер иконки',
  settingsIconSizeDesc: 'Размер иконки над заголовком заметки, в пикселях.',
  settingsHoverName: 'Показывать кнопку «Добавить иконку» только при наведении',
  settingsHoverDesc:
    'Если включено, кнопка «Добавить иконку» над заголовком скрыта, пока вы не наведёте курсор на область заголовка (только для десктопа).',
  settingsExplorerName: 'Показывать иконки в файловом менеджере',
  settingsExplorerDesc:
    'Отображать иконки заметок и папок в боковой панели файлов.',
  settingsTabsName: 'Показывать иконки во вкладках',
  settingsTabsDesc: 'Отображать иконки заметок в заголовках вкладок.',
  settingsHidePropName: 'Скрыть свойство иконки на странице',
  settingsHidePropDesc:
    'Скрыть свойство иконки из блока «Свойства» заметки, чтобы оно не загромождало страницу.',
  settingsPropertyIconsHeading: 'Иконки свойств',
  settingsPropertyIconsName: 'Показывать кастомные иконки свойств',
  settingsPropertyIconsDesc:
    'Задавать свойствам frontmatter кастомные иконки для каждой папки. Кликните правой кнопкой по иконке свойства, чтобы выбрать её. Соответствия хранятся в скрытом, редактируемом вручную файле «.facet-settings.yaml» внутри папки.',
  settingsMergeAncestorsName: 'Наследовать иконки свойств из родительских папок',
  settingsMergeAncestorsDesc:
    'Если включено, папка наследует иконки свойств из родительских папок (более глубокая папка переопределяет их, а корень хранилища работает как глобальные значения по умолчанию). Если выключено, применяется только ближайшая к заметке папка с настройками.',
  settingsMigrateName: 'Мигрировать существующие заметки при смене ключа',
  settingsMigrateDesc:
    'Если ВКЛ — переименование ключа выше переименует свойство во всех заметках, где используется старый ключ (значения иконок сохраняются). Если ВЫКЛ — новый ключ действует только на будущие изменения, существующие свойства не трогаются.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'заметка использует',
      few: 'заметки используют',
      many: 'заметок используют',
      other: 'заметок используют',
    })} «${key}» и ${plural(L, count, {
      one: 'будет изменена',
      few: 'будут изменены',
      many: 'будут изменены',
      other: 'будут изменены',
    })} при переименовании ключа.`,
  settingsCustomImagesHeading: 'Свои изображения',
  settingsCleanupImagesName: 'Очистить неиспользуемые изображения',
  settingsCleanupImagesDesc:
    'Удалить загруженные изображения-иконки, на которые больше не ссылается ни одна заметка или папка. Хранятся в скрытой папке внутри каталога настроек Obsidian.',
  settingsCleanupImagesButton: 'Очистить',

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: переименовано «${oldKey}» → «${newKey}» в ${count} ${plural(L, count, {
      one: 'файле',
      few: 'файлах',
      many: 'файлах',
      other: 'файлах',
    })}.`,
  noticeCleanedImages: (count) =>
    `Facet Icons: удалено ${count} неиспользуемых ${plural(L, count, {
      one: 'изображение',
      few: 'изображения',
      many: 'изображений',
      other: 'изображений',
    })}.`,
};
