import { LocaleStrings } from './types';

export const ja: LocaleStrings = {
  commandOpenPicker: '現在のノートのアイコンピッカーを開く',

  menuAddIcon: 'アイコンを追加',
  menuChangeIcon: 'アイコンを変更',

  pickerSearchPlaceholder: '絵文字とアイコンを検索…',
  pickerTabEmoji: '絵文字',
  pickerTabIcons: 'アイコン',
  pickerRemove: '削除',
  pickerNoEmoji: '一致する絵文字が見つかりません',
  pickerNoIcons: '一致するアイコンが見つかりません',
  pickerIconsHint: (shown, total) =>
    `${total} 件中 ${shown} 件のアイコンを表示中 — 入力して検索`,

  categories: {
    smileys_people: 'スマイリーと人物',
    animals_nature: '動物と自然',
    food_drink: '食べ物と飲み物',
    travel_places: '旅行と場所',
    activities: 'アクティビティ',
    objects: 'モノ',
    symbols: '記号',
    flags: '旗',
  },

  placeholderAddIcon: 'アイコンを追加',

  settingsFrontmatterKeyName: 'フロントマターのプロパティキー',
  settingsFrontmatterKeyDesc:
    'ノートのアイコンを保存する YAML フロントマターのプロパティ（例: icon: "🚀" または icon: "lucide-rocket"）。',
  settingsIconSizeName: 'アイコンサイズ',
  settingsIconSizeDesc: 'ノートのタイトル上に表示されるアイコンのサイズ（ピクセル）。',
  settingsHoverName: 'ホバー時のみ「アイコンを追加」ボタンを表示',
  settingsHoverDesc:
    '有効にすると、タイトル上の「アイコンを追加」ボタンは、タイトル領域にマウスを重ねるまで非表示のままになります（デスクトップのみ）。',
  settingsExplorerName: 'ファイルエクスプローラーにアイコンを表示',
  settingsExplorerDesc: 'ファイルエクスプローラーのサイドバーにノートのアイコンを表示します。',
  settingsTabsName: 'タブにアイコンを表示',
  settingsTabsDesc: 'タブのタイトルにノートのアイコンを表示します。',
  settingsHidePropName: 'ページ上でアイコンプロパティを非表示',
  settingsHidePropDesc:
    'ノートのプロパティ表示からアイコンプロパティを隠し、ページが煩雑にならないようにします。',
  settingsMigrateName: 'キー変更時に既存のノートを移行',
  settingsMigrateDesc:
    'オンの場合、上記のキーの名前を変更すると、古いキーを使用しているすべてのノートのプロパティ名も変更されます（アイコンの値は保持されます）。オフの場合、新しいキーは今後の変更にのみ適用され、既存のプロパティは変更されません。',
  settingsMigrateWarning: (count, key) =>
    `⚠ 現在 ${count} 件のノートが「${key}」を使用しており、キーの名前を変更すると変更されます。`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: ${count} 件のファイルで「${oldKey}」→「${newKey}」に名前を変更しました。`,

  pickerTabImage: '画像',
  pickerUploadImage: '画像をアップロード',
  pickerDeleteImage: '画像を削除',
  pickerImageLoadError: 'その画像を読み込めませんでした。',
  cropZoomIn: 'ズームイン',
  cropZoomOut: 'ズームアウト',
  cropApply: 'トリミングして適用',
  cropCancel: 'キャンセル',
  cropCornersSquare: '直角',
  cropCornersRounded: '角丸',
  cropCornersCircle: '円形',
  menuPropertyIconInherited: '親フォルダーから継承',
  settingsCustomImagesHeading: 'カスタム画像',
  settingsCleanupImagesName: '未使用の画像をクリーンアップ',
  settingsCleanupImagesDesc:
    'どのノートやフォルダーからも参照されなくなった、アップロード済みのアイコン画像を削除します。Obsidian の設定ディレクトリ内の隠しフォルダーに保存されています。',
  settingsCleanupImagesButton: 'クリーンアップ',
  noticeCleanedImages: (count) => `Facet Icons: 未使用の画像を ${count} 件削除しました。`,
  menuRemoveIcon: 'アイコンを削除',
  menuAddPropertyIcon: 'プロパティアイコンを追加',
  menuChangePropertyIcon: 'プロパティアイコンを変更',
  menuRemovePropertyIcon: 'プロパティアイコンを削除',
  menuAddFolderIcon: 'フォルダーアイコンを追加',
  menuChangeFolderIcon: 'フォルダーアイコンを変更',
  menuRemoveFolderIcon: 'フォルダーアイコンを削除',
  settingsPropertyIconsHeading: 'プロパティアイコン',
  settingsPropertyIconsName: 'カスタムプロパティアイコンを表示',
  settingsPropertyIconsDesc:
    'フロントマターのプロパティにフォルダーごとのカスタムアイコンを設定します。プロパティのアイコンを右クリックして設定できます。マッピングはフォルダー内の隠しファイルで手動編集可能な ".facet-settings.yaml" に保存されます。',
  settingsMergeAncestorsName: '親フォルダーからプロパティアイコンを継承',
  settingsMergeAncestorsDesc:
    'オンの場合、フォルダーは親フォルダーからプロパティアイコンを継承します（より深いフォルダーがそれらを上書きし、Vault のルートがグローバルの既定値として機能します）。オフの場合、ノートに最も近い設定を持つフォルダーのみが適用されます。',
};
