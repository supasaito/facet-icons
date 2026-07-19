import { LocaleStrings, plural } from './types';

const L = 'ar';

export const ar: LocaleStrings = {
  commandOpenPicker: 'فتح مُنتقي الأيقونات للملاحظة الحالية',

  menuAddIcon: 'إضافة أيقونة',
  menuChangeIcon: 'تغيير الأيقونة',

  pickerSearchPlaceholder: 'ابحث عن الرموز التعبيرية والأيقونات…',
  pickerTabEmoji: 'رموز تعبيرية',
  pickerTabIcons: 'أيقونات',
  pickerRemove: 'إزالة',
  pickerNoEmoji: 'لم يُعثر على رموز تعبيرية مطابقة',
  pickerNoIcons: 'لم يُعثر على أيقونات مطابقة',
  pickerIconsHint: (shown, total) =>
    `عرض ${shown} من ${total} أيقونة — اكتب للبحث عن المزيد`,

  categories: {
    smileys_people: 'الوجوه والأشخاص',
    animals_nature: 'الحيوانات والطبيعة',
    food_drink: 'الطعام والشراب',
    travel_places: 'السفر والأماكن',
    activities: 'الأنشطة',
    objects: 'الأشياء',
    symbols: 'الرموز',
    flags: 'الأعلام',
  },

  placeholderAddIcon: 'إضافة أيقونة',

  settingsFrontmatterKeyName: 'مفتاح خاصية الـ frontmatter',
  settingsFrontmatterKeyDesc:
    'خاصية YAML frontmatter التي تُخزَّن فيها أيقونة الملاحظة (مثل icon: "🚀" أو icon: "lucide-rocket").',
  settingsIconSizeName: 'حجم الأيقونة',
  settingsIconSizeDesc: 'حجم الأيقونة المعروضة فوق عنوان الملاحظة، بالبكسل.',
  settingsHoverName: 'إظهار زر «إضافة أيقونة» عند التمرير فقط',
  settingsHoverDesc:
    'عند التفعيل، يبقى زر «إضافة أيقونة» فوق العنوان مخفيًا حتى تمرّر المؤشر فوق منطقة العنوان (سطح المكتب فقط).',
  settingsExplorerName: 'إظهار الأيقونات في مستكشف الملفات',
  settingsExplorerDesc: 'عرض أيقونات الملاحظات في الشريط الجانبي لمستكشف الملفات.',
  settingsTabsName: 'إظهار الأيقونات في عناوين التبويبات',
  settingsTabsDesc: 'عرض أيقونات الملاحظات في عناوين التبويبات.',
  settingsHidePropName: 'إخفاء خاصية الأيقونة في الصفحة',
  settingsHidePropDesc:
    'يُخفي خاصية الأيقونة من عرض «الخصائص» للملاحظة كي لا تزدحم الصفحة.',
  settingsMigrateName: 'ترحيل الملاحظات الحالية عند تغيير المفتاح',
  settingsMigrateDesc:
    'عند التفعيل، تؤدي إعادة تسمية المفتاح أعلاه إلى إعادة تسمية الخاصية في كل ملاحظة تستخدم المفتاح القديم (تُحفَظ قيم الأيقونات). عند الإيقاف، ينطبق المفتاح الجديد على التغييرات المستقبلية فقط ولا تُمَس الخصائص الحالية.',
  settingsMigrateWarning: (count, key) =>
    `⚠ يستخدم «${key}» حاليًا ${count} ${plural(L, count, {
      zero: 'ملاحظة',
      one: 'ملاحظة',
      two: 'ملاحظتين',
      few: 'ملاحظات',
      many: 'ملاحظة',
      other: 'ملاحظة',
    })} وسيتم تعديلها عند إعادة تسمية المفتاح.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: أُعيدت تسمية «${oldKey}» ← «${newKey}» في ${count} ${plural(L, count, {
      zero: 'ملف',
      one: 'ملف',
      two: 'ملفين',
      few: 'ملفات',
      many: 'ملفًا',
      other: 'ملف',
    })}.`,

  pickerTabImage: 'صورة',
  pickerUploadImage: 'رفع صورة',
  pickerDeleteImage: 'حذف الصورة',
  pickerImageLoadError: 'تعذّر تحميل تلك الصورة.',
  cropZoomIn: 'تكبير',
  cropZoomOut: 'تصغير',
  cropApply: 'اقتصاص وتطبيق',
  cropCancel: 'إلغاء',
  cropCornersSquare: 'زوايا مربعة',
  cropCornersRounded: 'زوايا مدوّرة',
  cropCornersCircle: 'دائرة',
  menuPropertyIconInherited: 'موروثة من مجلد أصلي',
  settingsCustomImagesHeading: 'صور مخصّصة',
  settingsCleanupImagesName: 'تنظيف الصور غير المستخدمة',
  settingsCleanupImagesDesc:
    'حذف صور الأيقونات المرفوعة التي لم تعد مُشار إليها من أي ملاحظة أو مجلد. تُخزَّن في مجلد مخفي داخل مجلد إعدادات Obsidian لديك.',
  settingsCleanupImagesButton: 'تنظيف',
  noticeCleanedImages: (count) =>
    `Facet Icons: أُزيلت ${count} ${plural(L, count, {
      zero: 'صورة غير مستخدمة',
      one: 'صورة غير مستخدمة',
      two: 'صورتين غير مستخدمتين',
      few: 'صور غير مستخدمة',
      many: 'صورةً غير مستخدمة',
      other: 'صورة غير مستخدمة',
    })}.`,
  menuRemoveIcon: 'إزالة الأيقونة',
  menuAddPropertyIcon: 'إضافة أيقونة خاصية',
  menuChangePropertyIcon: 'تغيير أيقونة الخاصية',
  menuRemovePropertyIcon: 'إزالة أيقونة الخاصية',
  menuAddFolderIcon: 'إضافة أيقونة مجلد',
  menuChangeFolderIcon: 'تغيير أيقونة المجلد',
  menuRemoveFolderIcon: 'إزالة أيقونة المجلد',
  settingsPropertyIconsHeading: 'أيقونات الخصائص',
  settingsPropertyIconsName: 'إظهار أيقونات خصائص مخصّصة',
  settingsPropertyIconsDesc:
    'امنح خصائص الـ frontmatter أيقونات مخصّصة لكل مجلد. انقر بزر الفأرة الأيمن على أيقونة الخاصية لتعيين واحدة. تُخزَّن الارتباطات في ملف مخفي قابل للتحرير يدويًا باسم ".facet-settings.yaml" داخل المجلد.',
  settingsMergeAncestorsName: 'وراثة أيقونات الخصائص من المجلدات الأصلية',
  settingsMergeAncestorsDesc:
    'عند التفعيل، يرث المجلد أيقونات الخصائص من مجلداته الأصلية (يتجاوزها مجلد أعمق، ويعمل جذر القبو كإعداد افتراضي عام). عند الإيقاف، ينطبق فقط أقرب مجلد للملاحظة يحتوي على إعدادات.',
};
