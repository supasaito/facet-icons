import { LocaleStrings } from './types';

export const id: LocaleStrings = {
  commandOpenPicker: 'Buka pemilih ikon untuk catatan saat ini',

  menuAddIcon: 'Tambah ikon',
  menuChangeIcon: 'Ubah ikon',

  pickerSearchPlaceholder: 'Cari emoji dan ikon…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ikon',
  pickerRemove: 'Hapus',
  pickerNoEmoji: 'Tidak ada emoji yang cocok',
  pickerNoIcons: 'Tidak ada ikon yang cocok',
  pickerIconsHint: (shown, total) =>
    `Menampilkan ${shown} dari ${total} ikon — ketik untuk mencari lebih banyak`,

  categories: {
    smileys_people: 'Smiley & Orang',
    animals_nature: 'Hewan & Alam',
    food_drink: 'Makanan & Minuman',
    travel_places: 'Perjalanan & Tempat',
    activities: 'Aktivitas',
    objects: 'Objek',
    symbols: 'Simbol',
    flags: 'Bendera',
  },

  placeholderAddIcon: 'Tambah ikon',

  settingsFrontmatterKeyName: 'Kunci properti frontmatter',
  settingsFrontmatterKeyDesc:
    'Properti YAML frontmatter tempat ikon catatan disimpan (mis. icon: "🚀" atau icon: "lucide-rocket").',
  settingsIconSizeName: 'Ukuran ikon',
  settingsIconSizeDesc: 'Ukuran ikon yang ditampilkan di atas judul catatan, dalam piksel.',
  settingsHoverName: 'Tampilkan tombol "Tambah ikon" hanya saat hover',
  settingsHoverDesc:
    'Jika diaktifkan, tombol "Tambah ikon" di atas judul tetap tersembunyi sampai Anda mengarahkan kursor ke area judul (hanya desktop).',
  settingsExplorerName: 'Tampilkan ikon di penjelajah berkas',
  settingsExplorerDesc: 'Tampilkan ikon catatan di bilah samping penjelajah berkas.',
  settingsTabsName: 'Tampilkan ikon di tab',
  settingsTabsDesc: 'Tampilkan ikon catatan di judul tab.',
  settingsHidePropName: 'Sembunyikan properti ikon di halaman',
  settingsHidePropDesc:
    'Menyembunyikan properti ikon dari tampilan Properti catatan, agar tidak memenuhi halaman.',
  settingsMigrateName: 'Migrasikan catatan yang ada saat kunci berubah',
  settingsMigrateDesc:
    'Jika AKTIF, mengganti nama kunci di atas akan mengganti nama properti di setiap catatan yang menggunakan kunci lama (nilai ikon tetap dipertahankan). Jika NONAKTIF, kunci baru hanya berlaku untuk perubahan mendatang dan properti yang ada tidak diubah.',
  settingsMigrateWarning: (count, key) =>
    `⚠ Saat ini ${count} catatan menggunakan "${key}" dan akan diubah jika Anda mengganti nama kunci.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: mengganti nama "${oldKey}" → "${newKey}" di ${count} berkas.`,

  pickerTabImage: 'Gambar',
  pickerUploadImage: 'Unggah gambar',
  pickerDeleteImage: 'Hapus gambar',
  pickerImageLoadError: 'Tidak dapat memuat gambar tersebut.',
  cropZoomIn: 'Perbesar',
  cropZoomOut: 'Perkecil',
  cropApply: 'Pangkas & terapkan',
  cropCancel: 'Batal',
  cropCornersSquare: 'Sudut persegi',
  cropCornersRounded: 'Sudut membulat',
  cropCornersCircle: 'Lingkaran',
  menuPropertyIconInherited: 'Diwarisi dari folder induk',
  settingsCustomImagesHeading: 'Gambar khusus',
  settingsCleanupImagesName: 'Bersihkan gambar yang tidak digunakan',
  settingsCleanupImagesDesc:
    'Hapus gambar ikon yang diunggah yang tidak lagi dirujuk oleh catatan atau folder mana pun. Disimpan dalam folder tersembunyi di dalam direktori konfigurasi Obsidian Anda.',
  settingsCleanupImagesButton: 'Bersihkan',
  noticeCleanedImages: (count) => `Facet Icons: menghapus ${count} gambar yang tidak digunakan.`,
  menuRemoveIcon: 'Hapus ikon',
  menuAddPropertyIcon: 'Tambah ikon properti',
  menuChangePropertyIcon: 'Ubah ikon properti',
  menuRemovePropertyIcon: 'Hapus ikon properti',
  menuAddFolderIcon: 'Tambah ikon folder',
  menuChangeFolderIcon: 'Ubah ikon folder',
  menuRemoveFolderIcon: 'Hapus ikon folder',
  settingsPropertyIconsHeading: 'Ikon properti',
  settingsPropertyIconsName: 'Tampilkan ikon properti khusus',
  settingsPropertyIconsDesc:
    'Beri properti frontmatter ikon khusus per folder. Klik kanan ikon sebuah properti untuk menetapkannya. Pemetaan disimpan dalam berkas ".facet-settings.yaml" tersembunyi yang dapat disunting manual di dalam folder.',
  settingsMergeAncestorsName: 'Warisi ikon properti dari folder induk',
  settingsMergeAncestorsDesc:
    'Jika AKTIF, sebuah folder mewarisi ikon properti dari folder induknya (folder yang lebih dalam menggantinya, dan akar vault berfungsi sebagai default global). Jika NONAKTIF, hanya folder terdekat dengan pengaturan dari catatan yang berlaku.',
};
