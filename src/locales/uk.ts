import { LocaleStrings, plural } from './types';

const L = 'uk';

export const uk: LocaleStrings = {
  commandOpenPicker: 'Відкрити вибір іконки для поточної нотатки',

  menuAddIcon: 'Додати іконку',
  menuChangeIcon: 'Змінити іконку',

  pickerSearchPlaceholder: 'Пошук емодзі та іконок…',
  pickerTabEmoji: 'Емодзі',
  pickerTabIcons: 'Іконки',
  pickerRemove: 'Прибрати',
  pickerNoEmoji: 'Відповідних емодзі не знайдено',
  pickerNoIcons: 'Відповідних іконок не знайдено',
  pickerIconsHint: (shown, total) =>
    `Показано ${shown} з ${total} іконок — почніть вводити для пошуку`,

  categories: {
    smileys_people: 'Смайли та люди',
    animals_nature: 'Тварини та природа',
    food_drink: 'Їжа та напої',
    travel_places: 'Подорожі та місця',
    activities: 'Активності',
    objects: 'Об’єкти',
    symbols: 'Символи',
    flags: 'Прапори',
  },

  placeholderAddIcon: 'Додати іконку',

  settingsFrontmatterKeyName: 'Ключ властивості у frontmatter',
  settingsFrontmatterKeyDesc:
    'Властивість YAML-frontmatter, у якій зберігається іконка нотатки (наприклад, icon: "🚀" або icon: "lucide-rocket").',
  settingsIconSizeName: 'Розмір іконки',
  settingsIconSizeDesc: 'Розмір іконки над заголовком нотатки, у пікселях.',
  settingsHoverName: 'Показувати кнопку «Додати іконку» лише під час наведення',
  settingsHoverDesc:
    'Якщо ввімкнено, кнопка «Додати іконку» над заголовком прихована, доки ви не наведете курсор на область заголовка (лише для комп’ютера).',
  settingsExplorerName: 'Показувати іконки у файловому провіднику',
  settingsExplorerDesc: 'Показувати іконки нотаток на бічній панелі файлів.',
  settingsTabsName: 'Показувати іконки у вкладках',
  settingsTabsDesc: 'Показувати іконки нотаток у заголовках вкладок.',
  settingsHidePropName: 'Приховати властивість іконки на сторінці',
  settingsHidePropDesc:
    'Приховує властивість іконки з подання «Властивості» нотатки, щоб не захаращувати сторінку.',
  settingsMigrateName: 'Мігрувати наявні нотатки під час зміни ключа',
  settingsMigrateDesc:
    'Якщо УВІМКНЕНО — перейменування ключа вище перейменує властивість у всіх нотатках, де використовується старий ключ (значення іконок зберігаються). Якщо ВИМКНЕНО — новий ключ діє лише на майбутні зміни, а наявні властивості не змінюються.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'нотатка використовує',
      few: 'нотатки використовують',
      many: 'нотаток використовують',
      other: 'нотаток використовують',
    })} «${key}» і ${plural(L, count, {
      one: 'буде змінена',
      few: 'будуть змінені',
      many: 'будуть змінені',
      other: 'будуть змінені',
    })} після перейменування ключа.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: перейменовано «${oldKey}» → «${newKey}» у ${count} ${plural(L, count, {
      one: 'файлі',
      few: 'файлах',
      many: 'файлах',
      other: 'файлах',
    })}.`,

  pickerTabImage: 'Зображення',
  pickerUploadImage: 'Завантажити зображення',
  pickerDeleteImage: 'Видалити зображення',
  pickerImageLoadError: 'Не вдалося завантажити це зображення.',
  cropZoomIn: 'Збільшити',
  cropZoomOut: 'Зменшити',
  cropApply: 'Обрізати та застосувати',
  cropCancel: 'Скасувати',
  cropCornersSquare: 'Прямі кути',
  cropCornersRounded: 'Заокруглені кути',
  cropCornersCircle: 'Коло',
  menuPropertyIconInherited: 'Успадковано з батьківської папки',
  settingsCustomImagesHeading: 'Власні зображення',
  settingsCleanupImagesName: 'Очистити невикористані зображення',
  settingsCleanupImagesDesc:
    'Видаляє завантажені зображення іконок, на які більше не посилається жодна нотатка чи папка. Зберігаються в прихованій папці всередині каталогу конфігурації Obsidian.',
  settingsCleanupImagesButton: 'Очистити',
  noticeCleanedImages: (count) =>
    `Facet Icons: видалено ${count} ${plural(L, count, {
      one: 'невикористане зображення',
      few: 'невикористані зображення',
      many: 'невикористаних зображень',
      other: 'невикористаних зображень',
    })}.`,
  menuRemoveIcon: 'Прибрати іконку',
  menuAddPropertyIcon: 'Додати іконку властивості',
  menuChangePropertyIcon: 'Змінити іконку властивості',
  menuRemovePropertyIcon: 'Прибрати іконку властивості',
  menuAddFolderIcon: 'Додати іконку папки',
  menuChangeFolderIcon: 'Змінити іконку папки',
  menuRemoveFolderIcon: 'Прибрати іконку папки',
  settingsPropertyIconsHeading: 'Іконки властивостей',
  settingsPropertyIconsName: 'Показувати власні іконки властивостей',
  settingsPropertyIconsDesc:
    'Надавайте властивостям frontmatter власні іконки для кожної папки. Клацніть правою кнопкою миші іконку властивості, щоб її встановити. Зіставлення зберігаються у прихованому файлі ".facet-settings.yaml" усередині папки, який можна редагувати вручну.',
  settingsMergeAncestorsName: 'Успадковувати іконки властивостей від батьківських папок',
  settingsMergeAncestorsDesc:
    'Якщо УВІМКНЕНО, папка успадковує іконки властивостей від своїх батьківських папок (глибша папка їх перевизначає, а коренева папка сховища діє як глобальне значення за замовчуванням). Якщо ВИМКНЕНО, застосовується лише найближча до нотатки папка з налаштуваннями.',
};
