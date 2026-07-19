import { LocaleStrings } from './types';

export const zh: LocaleStrings = {
  commandOpenPicker: '为当前笔记打开图标选择器',

  menuAddIcon: '添加图标',
  menuChangeIcon: '更改图标',

  pickerSearchPlaceholder: '搜索表情和图标…',
  pickerTabEmoji: '表情',
  pickerTabIcons: '图标',
  pickerRemove: '移除',
  pickerNoEmoji: '未找到匹配的表情',
  pickerNoIcons: '未找到匹配的图标',
  pickerIconsHint: (shown, total) =>
    `显示 ${total} 个图标中的 ${shown} 个 — 输入以搜索更多`,

  categories: {
    smileys_people: '表情与人物',
    animals_nature: '动物与自然',
    food_drink: '食物与饮品',
    travel_places: '旅行与地点',
    activities: '活动',
    objects: '物品',
    symbols: '符号',
    flags: '旗帜',
  },

  placeholderAddIcon: '添加图标',

  settingsFrontmatterKeyName: 'Frontmatter 属性键',
  settingsFrontmatterKeyDesc:
    '存储笔记图标的 YAML frontmatter 属性（例如 icon: "🚀" 或 icon: "lucide-rocket"）。',
  settingsIconSizeName: '图标大小',
  settingsIconSizeDesc: '显示在笔记标题上方的图标大小（像素）。',
  settingsHoverName: '仅在悬停时显示“添加图标”按钮',
  settingsHoverDesc:
    '启用后，标题上方的“添加图标”按钮将保持隐藏，直到你将鼠标悬停在标题区域上（仅限桌面端）。',
  settingsExplorerName: '在文件管理器中显示图标',
  settingsExplorerDesc: '在文件管理器侧边栏中显示笔记图标。',
  settingsTabsName: '在标签页中显示图标',
  settingsTabsDesc: '在标签页标题中显示笔记图标。',
  settingsHidePropName: '在页面中隐藏图标属性',
  settingsHidePropDesc: '在笔记的“属性”视图中隐藏图标属性，以免使页面杂乱。',
  settingsMigrateName: '更改键时迁移现有笔记',
  settingsMigrateDesc:
    '开启后，重命名上方的键会重命名所有使用旧键的笔记中的该属性（图标值会保留）。关闭时，新键仅适用于未来的更改，现有属性保持不变。',
  settingsMigrateWarning: (count, key) =>
    `⚠ 目前有 ${count} 篇笔记使用“${key}”，重命名该键时将被修改。`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons：已在 ${count} 个文件中将“${oldKey}”重命名为“${newKey}”。`,

  pickerTabImage: '图片',
  pickerUploadImage: '上传图片',
  pickerDeleteImage: '删除图片',
  pickerImageLoadError: '无法加载该图片。',
  cropZoomIn: '放大',
  cropZoomOut: '缩小',
  cropApply: '裁剪并应用',
  cropCancel: '取消',
  cropCornersSquare: '直角',
  cropCornersRounded: '圆角',
  cropCornersCircle: '圆形',
  menuPropertyIconInherited: '继承自上级文件夹',
  settingsCustomImagesHeading: '自定义图片',
  settingsCleanupImagesName: '清理未使用的图片',
  settingsCleanupImagesDesc:
    '删除不再被任何笔记或文件夹引用的已上传图标图片。存储在 Obsidian 配置目录内的隐藏文件夹中。',
  settingsCleanupImagesButton: '清理',
  noticeCleanedImages: (count) => `Facet Icons：已删除 ${count} 张未使用的图片。`,
  menuRemoveIcon: '移除图标',
  menuAddPropertyIcon: '添加属性图标',
  menuChangePropertyIcon: '更改属性图标',
  menuRemovePropertyIcon: '移除属性图标',
  menuAddFolderIcon: '添加文件夹图标',
  menuChangeFolderIcon: '更改文件夹图标',
  menuRemoveFolderIcon: '移除文件夹图标',
  settingsPropertyIconsHeading: '属性图标',
  settingsPropertyIconsName: '显示自定义属性图标',
  settingsPropertyIconsDesc:
    '为 frontmatter 属性按文件夹设置自定义图标。右键点击某个属性的图标即可设置。映射关系存储在文件夹内一个隐藏且可手动编辑的 ".facet-settings.yaml" 文件中。',
  settingsMergeAncestorsName: '从上级文件夹继承属性图标',
  settingsMergeAncestorsDesc:
    '开启后，文件夹会从其上级文件夹继承属性图标（更深层的文件夹会覆盖它们，而库根目录充当全局默认值）。关闭时，仅应用笔记最近的、带有设置的文件夹。',
};
