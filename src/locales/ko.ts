import { LocaleStrings } from './types';

export const ko: LocaleStrings = {
  commandOpenPicker: '현재 노트의 아이콘 선택기 열기',

  menuAddIcon: '아이콘 추가',
  menuChangeIcon: '아이콘 변경',

  pickerSearchPlaceholder: '이모지 및 아이콘 검색…',
  pickerTabEmoji: '이모지',
  pickerTabIcons: '아이콘',
  pickerRemove: '제거',
  pickerNoEmoji: '일치하는 이모지가 없습니다',
  pickerNoIcons: '일치하는 아이콘이 없습니다',
  pickerIconsHint: (shown, total) =>
    `아이콘 ${total}개 중 ${shown}개 표시 중 — 입력하여 더 검색`,

  categories: {
    smileys_people: '스마일리 및 사람',
    animals_nature: '동물 및 자연',
    food_drink: '음식 및 음료',
    travel_places: '여행 및 장소',
    activities: '활동',
    objects: '사물',
    symbols: '기호',
    flags: '깃발',
  },

  placeholderAddIcon: '아이콘 추가',

  settingsFrontmatterKeyName: '프론트매터 속성 키',
  settingsFrontmatterKeyDesc:
    '노트 아이콘이 저장되는 YAML 프론트매터 속성 (예: icon: "🚀" 또는 icon: "lucide-rocket").',
  settingsIconSizeName: '아이콘 크기',
  settingsIconSizeDesc: '노트 제목 위에 표시되는 아이콘의 크기 (픽셀).',
  settingsHoverName: '마우스를 올렸을 때만 "아이콘 추가" 버튼 표시',
  settingsHoverDesc:
    '활성화하면 제목 위의 "아이콘 추가" 버튼이 제목 영역에 마우스를 올릴 때까지 숨겨집니다 (데스크톱 전용).',
  settingsExplorerName: '파일 탐색기에 아이콘 표시',
  settingsExplorerDesc: '파일 탐색기 사이드바에 노트 아이콘을 표시합니다.',
  settingsTabsName: '탭에 아이콘 표시',
  settingsTabsDesc: '탭 제목에 노트 아이콘을 표시합니다.',
  settingsHidePropName: '페이지에서 아이콘 속성 숨기기',
  settingsHidePropDesc:
    '노트의 속성 보기에서 아이콘 속성을 숨겨 페이지가 지저분해지지 않도록 합니다.',
  settingsMigrateName: '키 변경 시 기존 노트 마이그레이션',
  settingsMigrateDesc:
    '켜면 위의 키 이름을 변경할 때 이전 키를 사용하는 모든 노트의 속성 이름도 변경됩니다 (아이콘 값은 유지됨). 끄면 새 키는 향후 변경에만 적용되고 기존 속성은 그대로 유지됩니다.',
  settingsMigrateWarning: (count, key) =>
    `⚠ 현재 ${count}개의 노트가 "${key}"을(를) 사용하고 있으며, 키 이름을 변경하면 수정됩니다.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: ${count}개 파일에서 "${oldKey}" → "${newKey}"(으)로 이름을 변경했습니다.`,

  pickerTabImage: '이미지',
  pickerUploadImage: '이미지 업로드',
  pickerDeleteImage: '이미지 삭제',
  pickerImageLoadError: '해당 이미지를 불러올 수 없습니다.',
  cropZoomIn: '확대',
  cropZoomOut: '축소',
  cropApply: '자르고 적용',
  cropCancel: '취소',
  cropCornersSquare: '직각 모서리',
  cropCornersRounded: '둥근 모서리',
  cropCornersCircle: '원형',
  menuPropertyIconInherited: '상위 폴더에서 상속됨',
  settingsCustomImagesHeading: '사용자 지정 이미지',
  settingsCleanupImagesName: '사용하지 않는 이미지 정리',
  settingsCleanupImagesDesc:
    '어떤 노트나 폴더에서도 더 이상 참조되지 않는 업로드된 아이콘 이미지를 삭제합니다. Obsidian 설정 디렉터리 내의 숨김 폴더에 저장됩니다.',
  settingsCleanupImagesButton: '정리',
  noticeCleanedImages: (count) => `Facet Icons: 사용하지 않는 이미지 ${count}개를 삭제했습니다.`,
  menuRemoveIcon: '아이콘 제거',
  menuAddPropertyIcon: '속성 아이콘 추가',
  menuChangePropertyIcon: '속성 아이콘 변경',
  menuRemovePropertyIcon: '속성 아이콘 제거',
  menuAddFolderIcon: '폴더 아이콘 추가',
  menuChangeFolderIcon: '폴더 아이콘 변경',
  menuRemoveFolderIcon: '폴더 아이콘 제거',
  settingsPropertyIconsHeading: '속성 아이콘',
  settingsPropertyIconsName: '사용자 지정 속성 아이콘 표시',
  settingsPropertyIconsDesc:
    '프론트매터 속성에 폴더별 사용자 지정 아이콘을 지정합니다. 속성의 아이콘을 마우스 오른쪽 버튼으로 클릭하여 설정하세요. 매핑은 폴더 내의 숨겨진, 수동으로 편집 가능한 ".facet-settings.yaml" 파일에 저장됩니다.',
  settingsMergeAncestorsName: '상위 폴더에서 속성 아이콘 상속',
  settingsMergeAncestorsDesc:
    '켜면 폴더가 상위 폴더에서 속성 아이콘을 상속합니다 (더 깊은 폴더가 이를 재정의하며, 보관함 루트가 전역 기본값 역할을 합니다). 끄면 노트에서 가장 가까운, 설정이 있는 폴더만 적용됩니다.',
};
