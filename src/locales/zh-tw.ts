import { LocaleStrings } from './types';

export const zhTW: LocaleStrings = {
  commandOpenPicker: '為目前筆記開啟圖示選擇器',

  menuAddIcon: '新增圖示',
  menuChangeIcon: '變更圖示',
  menuRemoveIcon: '移除圖示',

  menuAddPropertyIcon: '新增屬性圖示',
  menuChangePropertyIcon: '變更屬性圖示',
  menuRemovePropertyIcon: '移除屬性圖示',

  menuAddFolderIcon: '新增資料夾圖示',
  menuChangeFolderIcon: '變更資料夾圖示',
  menuRemoveFolderIcon: '移除資料夾圖示',

  pickerSearchPlaceholder: '搜尋表情符號與圖示…',
  pickerTabEmoji: '表情符號',
  pickerTabIcons: '圖示',
  pickerRemove: '移除',
  pickerNoEmoji: '找不到相符的表情符號',
  pickerNoIcons: '找不到相符的圖示',
  pickerIconsHint: (shown, total) =>
    `顯示 ${total} 個圖示中的 ${shown} 個 — 輸入以搜尋更多`,

  categories: {
    smileys_people: '表情與人物',
    animals_nature: '動物與自然',
    food_drink: '食物與飲品',
    travel_places: '旅遊與地點',
    activities: '活動',
    objects: '物件',
    symbols: '符號',
    flags: '旗幟',
  },

  placeholderAddIcon: '新增圖示',

  settingsFrontmatterKeyName: 'Frontmatter 屬性鍵',
  settingsFrontmatterKeyDesc:
    '儲存筆記圖示的 YAML frontmatter 屬性（例如 icon: "🚀" 或 icon: "lucide-rocket"）。',
  settingsIconSizeName: '圖示大小',
  settingsIconSizeDesc: '顯示在筆記標題上方的圖示大小（像素）。',
  settingsHoverName: '僅在滑鼠停留時顯示「新增圖示」按鈕',
  settingsHoverDesc:
    '啟用後，標題上方的「新增圖示」按鈕會保持隱藏，直到你將滑鼠移到標題區域（僅限桌面版）。',
  settingsExplorerName: '在檔案總管中顯示圖示',
  settingsExplorerDesc: '在檔案總管側邊欄中顯示筆記圖示。',
  settingsTabsName: '在分頁中顯示圖示',
  settingsTabsDesc: '在分頁標題中顯示筆記圖示。',
  settingsHidePropName: '在頁面中隱藏圖示屬性',
  settingsHidePropDesc: '在筆記的「屬性」檢視中隱藏圖示屬性，以免頁面雜亂。',
  settingsPropertyIconsHeading: '屬性圖示',
  settingsPropertyIconsName: '顯示自訂屬性圖示',
  settingsPropertyIconsDesc:
    '為 frontmatter 屬性設定每個資料夾的自訂圖示。在屬性的圖示上按右鍵即可設定。對應關係儲存在資料夾內一個隱藏、可手動編輯的「.facet-settings.yaml」中。',
  settingsMergeAncestorsName: '從上層資料夾繼承屬性圖示',
  settingsMergeAncestorsDesc:
    '開啟後，資料夾會從其上層資料夾繼承屬性圖示（較深的資料夾會覆寫，儲存庫根目錄則作為全域預設）。關閉時，僅套用筆記最接近且具有設定的資料夾。',

  settingsMigrateName: '變更鍵時遷移現有筆記',
  settingsMigrateDesc:
    '開啟後，重新命名上方的鍵會重新命名所有使用舊鍵的筆記中的該屬性（圖示值會保留）。關閉時，新鍵僅適用於未來的變更，現有屬性維持不變。',
  settingsMigrateWarning: (count, key) =>
    `⚠ 目前有 ${count} 篇筆記使用「${key}」，重新命名該鍵時將會被修改。`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons：已在 ${count} 個檔案中將「${oldKey}」重新命名為「${newKey}」。`,

  pickerTabImage: '圖片',
  pickerUploadImage: '上傳圖片',
  pickerDeleteImage: '刪除圖片',
  pickerImageLoadError: '無法載入該圖片。',
  cropZoomIn: '放大',
  cropZoomOut: '縮小',
  cropApply: '裁剪並套用',
  cropCancel: '取消',
  cropCornersSquare: '直角',
  cropCornersRounded: '圓角',
  cropCornersCircle: '圓形',
  menuPropertyIconInherited: '繼承自上層資料夾',
  settingsCustomImagesHeading: '自訂圖片',
  settingsCleanupImagesName: '清理未使用的圖片',
  settingsCleanupImagesDesc:
    '刪除不再被任何筆記或資料夾引用的已上傳圖示圖片。儲存在 Obsidian 設定目錄內的隱藏資料夾中。',
  settingsCleanupImagesButton: '清理',
  noticeCleanedImages: (count) => `Facet Icons：已刪除 ${count} 張未使用的圖片。`,
};
