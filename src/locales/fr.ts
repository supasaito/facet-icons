import { LocaleStrings, plural } from './types';

const L = 'fr';

export const fr: LocaleStrings = {
  commandOpenPicker: "Ouvrir le sélecteur d'icône pour la note actuelle",

  menuAddIcon: 'Ajouter une icône',
  menuChangeIcon: "Changer d'icône",

  pickerSearchPlaceholder: 'Rechercher des emojis et des icônes…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Icônes',
  pickerRemove: 'Retirer',
  pickerNoEmoji: 'Aucun emoji correspondant',
  pickerNoIcons: 'Aucune icône correspondante',
  pickerIconsHint: (shown, total) =>
    `${shown} icônes sur ${total} — tapez pour en chercher davantage`,

  categories: {
    smileys_people: 'Émoticônes et personnes',
    animals_nature: 'Animaux et nature',
    food_drink: 'Nourriture et boissons',
    travel_places: 'Voyages et lieux',
    activities: 'Activités',
    objects: 'Objets',
    symbols: 'Symboles',
    flags: 'Drapeaux',
  },

  placeholderAddIcon: 'Ajouter une icône',

  settingsFrontmatterKeyName: 'Clé de propriété frontmatter',
  settingsFrontmatterKeyDesc:
    "La propriété YAML frontmatter où l'icône de la note est stockée (par ex. icon: \"🚀\" ou icon: \"lucide-rocket\").",
  settingsIconSizeName: "Taille de l'icône",
  settingsIconSizeDesc:
    "Taille de l'icône affichée au-dessus du titre de la note, en pixels.",
  settingsHoverName: 'Afficher « Ajouter une icône » seulement au survol',
  settingsHoverDesc:
    "Lorsque activé, le bouton « Ajouter une icône » au-dessus du titre reste masqué jusqu'à ce que vous survoliez la zone du titre (bureau uniquement).",
  settingsExplorerName: "Afficher les icônes dans l'explorateur de fichiers",
  settingsExplorerDesc:
    "Afficher les icônes des notes dans la barre latérale de l'explorateur de fichiers.",
  settingsTabsName: 'Afficher les icônes dans les onglets',
  settingsTabsDesc: 'Afficher les icônes des notes dans les en-têtes des onglets.',
  settingsHidePropName: "Masquer la propriété d'icône sur la page",
  settingsHidePropDesc:
    "Masque la propriété d'icône dans la vue Propriétés de la note, afin de ne pas encombrer la page.",
  settingsMigrateName: 'Migrer les notes existantes lors du changement de clé',
  settingsMigrateDesc:
    "Lorsque activé, renommer la clé ci-dessus renomme la propriété dans chaque note qui utilise l'ancienne clé (les valeurs d'icône sont conservées). Lorsque désactivé, la nouvelle clé ne s'applique qu'aux modifications futures et les propriétés existantes ne sont pas touchées.",
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'note utilise',
      other: 'notes utilisent',
    })} actuellement « ${key} » et ${plural(L, count, {
      one: 'serait modifiée',
      other: 'seraient modifiées',
    })} si vous renommez la clé.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons : « ${oldKey} » → « ${newKey} » renommé dans ${count} ${plural(L, count, {
      one: 'fichier',
      other: 'fichiers',
    })}.`,

  pickerTabImage: 'Image',
  pickerUploadImage: 'Téléverser une image',
  pickerDeleteImage: "Supprimer l'image",
  pickerImageLoadError: "Impossible de charger cette image.",
  cropZoomIn: 'Zoom avant',
  cropZoomOut: 'Zoom arrière',
  cropApply: 'Recadrer et appliquer',
  cropCancel: 'Annuler',
  cropCornersSquare: 'Coins carrés',
  cropCornersRounded: 'Coins arrondis',
  cropCornersCircle: 'Cercle',
  menuPropertyIconInherited: "Hérité d'un dossier parent",
  settingsCustomImagesHeading: 'Images personnalisées',
  settingsCleanupImagesName: 'Nettoyer les images inutilisées',
  settingsCleanupImagesDesc:
    "Supprimer les images d'icônes téléversées qui ne sont plus référencées par aucune note ni aucun dossier. Elles sont stockées dans un dossier caché de votre répertoire de configuration Obsidian.",
  settingsCleanupImagesButton: 'Nettoyer',
  noticeCleanedImages: (count) =>
    `Facet Icons : ${count} ${plural(L, count, {
      one: 'image inutilisée supprimée',
      other: 'images inutilisées supprimées',
    })}.`,
  menuRemoveIcon: 'Retirer l’icône',
  menuAddPropertyIcon: 'Ajouter une icône de propriété',
  menuChangePropertyIcon: 'Changer l’icône de propriété',
  menuRemovePropertyIcon: 'Retirer l’icône de propriété',
  menuAddFolderIcon: 'Ajouter une icône de dossier',
  menuChangeFolderIcon: 'Changer l’icône de dossier',
  menuRemoveFolderIcon: 'Retirer l’icône de dossier',
  settingsPropertyIconsHeading: 'Icônes de propriété',
  settingsPropertyIconsName: 'Afficher des icônes de propriété personnalisées',
  settingsPropertyIconsDesc:
    'Attribuez des icônes personnalisées aux propriétés frontmatter, par dossier. Faites un clic droit sur l’icône d’une propriété pour en définir une. Les associations sont stockées dans un fichier caché et modifiable à la main ".facet-settings.yaml" à l’intérieur du dossier.',
  settingsMergeAncestorsName: 'Hériter les icônes de propriété des dossiers parents',
  settingsMergeAncestorsDesc:
    'Lorsque activé, un dossier hérite des icônes de propriété de ses dossiers parents (un dossier plus profond les remplace, et la racine du coffre-fort sert de valeur par défaut globale). Lorsque désactivé, seul le dossier le plus proche de la note ayant des paramètres s’applique.',
};
