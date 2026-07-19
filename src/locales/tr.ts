import { LocaleStrings, plural } from './types';

const L = 'tr';

export const tr: LocaleStrings = {
  commandOpenPicker: 'Geçerli not için simge seçiciyi aç',

  menuAddIcon: 'Simge ekle',
  menuChangeIcon: 'Simgeyi değiştir',

  pickerSearchPlaceholder: 'Emoji ve simge ara…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Simgeler',
  pickerRemove: 'Kaldır',
  pickerNoEmoji: 'Eşleşen emoji bulunamadı',
  pickerNoIcons: 'Eşleşen simge bulunamadı',
  pickerIconsHint: (shown, total) =>
    `${total} simgeden ${shown} tanesi gösteriliyor — daha fazlası için yazın`,

  categories: {
    smileys_people: 'İfadeler ve insanlar',
    animals_nature: 'Hayvanlar ve doğa',
    food_drink: 'Yiyecek ve içecek',
    travel_places: 'Seyahat ve yerler',
    activities: 'Etkinlikler',
    objects: 'Nesneler',
    symbols: 'Semboller',
    flags: 'Bayraklar',
  },

  placeholderAddIcon: 'Simge ekle',

  settingsFrontmatterKeyName: 'Frontmatter özellik anahtarı',
  settingsFrontmatterKeyDesc:
    'Not simgesinin saklandığı YAML frontmatter özelliği (örn. icon: "🚀" veya icon: "lucide-rocket").',
  settingsIconSizeName: 'Simge boyutu',
  settingsIconSizeDesc: 'Not başlığının üstünde gösterilen simgenin piksel cinsinden boyutu.',
  settingsHoverName: '"Simge ekle" düğmesini yalnızca üzerine gelince göster',
  settingsHoverDesc:
    'Etkinleştirildiğinde, başlığın üstündeki "Simge ekle" düğmesi, imleci başlık alanının üzerine getirene kadar gizli kalır (yalnızca masaüstü).',
  settingsExplorerName: 'Simgeleri dosya gezgininde göster',
  settingsExplorerDesc: 'Not simgelerini dosya gezgini kenar çubuğunda göster.',
  settingsTabsName: 'Simgeleri sekme başlıklarında göster',
  settingsTabsDesc: 'Not simgelerini sekme başlıklarında göster.',
  settingsHidePropName: 'Simge özelliğini sayfada gizle',
  settingsHidePropDesc:
    'Sayfayı dağıtmaması için simge özelliğini notun Özellikler görünümünden gizler.',
  settingsMigrateName: 'Anahtar değiştiğinde mevcut notları taşı',
  settingsMigrateDesc:
    'AÇIK olduğunda, yukarıdaki anahtarı yeniden adlandırmak, eski anahtarı kullanan her nottaki özelliği yeniden adlandırır (simge değerleri korunur). KAPALI olduğunda, yeni anahtar yalnızca gelecekteki değişiklikler için geçerlidir ve mevcut özellikler değiştirilmez.',
  settingsMigrateWarning: (count, key) =>
    `⚠ Şu anda ${count} ${plural(L, count, {
      one: 'not',
      other: 'not',
    })} "${key}" kullanıyor ve anahtarı yeniden adlandırırsanız değiştirilecek.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: ${count} ${plural(L, count, {
      one: 'dosyada',
      other: 'dosyada',
    })} "${oldKey}" → "${newKey}" olarak değiştirildi.`,

  pickerTabImage: 'Görsel',
  pickerUploadImage: 'Görsel yükle',
  pickerDeleteImage: 'Görseli sil',
  pickerImageLoadError: 'Bu görsel yüklenemedi.',
  cropZoomIn: 'Yakınlaştır',
  cropZoomOut: 'Uzaklaştır',
  cropApply: 'Kırp ve uygula',
  cropCancel: 'İptal',
  cropCornersSquare: 'Kare köşeler',
  cropCornersRounded: 'Yuvarlatılmış köşeler',
  cropCornersCircle: 'Daire',
  menuPropertyIconInherited: 'Üst klasörden devralındı',
  settingsCustomImagesHeading: 'Özel görseller',
  settingsCleanupImagesName: 'Kullanılmayan görselleri temizle',
  settingsCleanupImagesDesc:
    'Artık hiçbir not veya klasör tarafından kullanılmayan yüklenmiş simge görsellerini sil. Obsidian yapılandırma dizininizdeki gizli bir klasörde saklanır.',
  settingsCleanupImagesButton: 'Temizle',
  noticeCleanedImages: (count) =>
    `Facet Icons: kullanılmayan ${count} ${plural(L, count, {
      one: 'görsel',
      other: 'görsel',
    })} kaldırıldı.`,
  menuRemoveIcon: 'Simgeyi kaldır',
  menuAddPropertyIcon: 'Özellik simgesi ekle',
  menuChangePropertyIcon: 'Özellik simgesini değiştir',
  menuRemovePropertyIcon: 'Özellik simgesini kaldır',
  menuAddFolderIcon: 'Klasör simgesi ekle',
  menuChangeFolderIcon: 'Klasör simgesini değiştir',
  menuRemoveFolderIcon: 'Klasör simgesini kaldır',
  settingsPropertyIconsHeading: 'Özellik simgeleri',
  settingsPropertyIconsName: 'Özel özellik simgelerini göster',
  settingsPropertyIconsDesc:
    'Frontmatter özelliklerine klasör başına özel simgeler verin. Bir özelliğin simgesine sağ tıklayarak simge belirleyin. Eşlemeler, klasörün içinde gizli ve elle düzenlenebilir bir ".facet-settings.yaml" dosyasında saklanır.',
  settingsMergeAncestorsName: 'Özellik simgelerini üst klasörlerden devral',
  settingsMergeAncestorsDesc:
    'AÇIK olduğunda, bir klasör özellik simgelerini üst klasörlerinden devralır (daha derin bir klasör bunları geçersiz kılar ve kasa kökü genel varsayılan görevi görür). KAPALI olduğunda, yalnızca notun ayarları olan en yakın klasörü uygulanır.',
};
