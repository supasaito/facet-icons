import { LocaleStrings, plural } from './types';

const L = 'ru';

export const ru: LocaleStrings = {
  commandOpenPicker: 'Открыть выбор иконки для текущей заметки',

  menuAddIcon: 'Добавить иконку',
  menuChangeIcon: 'Изменить иконку',

  pickerSearchPlaceholder: 'Поиск эмодзи и иконок…',
  pickerTabEmoji: 'Эмодзи',
  pickerTabIcons: 'Иконки',
  pickerRemove: 'Убрать',
  pickerNoEmoji: 'Подходящих эмодзи не найдено',
  pickerNoIcons: 'Подходящих иконок не найдено',
  pickerIconsHint: (shown, total) =>
    `Показано ${shown} из ${total} иконок — начните вводить для поиска`,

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
  settingsExplorerDesc: 'Отображать иконки заметок в боковой панели файлов.',
  settingsTabsName: 'Показывать иконки во вкладках',
  settingsTabsDesc: 'Отображать иконки заметок в заголовках вкладок.',
  settingsHidePropName: 'Скрыть свойство иконки на странице',
  settingsHidePropDesc:
    'Скрыть свойство иконки из блока «Свойства» заметки, чтобы оно не загромождало страницу.',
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

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: переименовано «${oldKey}» → «${newKey}» в ${count} ${plural(L, count, {
      one: 'файле',
      few: 'файлах',
      many: 'файлах',
      other: 'файлах',
    })}.`,
};
