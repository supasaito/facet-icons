import { LocaleStrings, plural } from './types';

const L = 'es';

export const es: LocaleStrings = {
  commandOpenPicker: 'Abrir el selector de iconos para la nota actual',

  menuAddIcon: 'Añadir icono',
  menuChangeIcon: 'Cambiar icono',

  pickerSearchPlaceholder: 'Buscar emojis e iconos…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Iconos',
  pickerRemove: 'Quitar',
  pickerNoEmoji: 'No se encontraron emojis',
  pickerNoIcons: 'No se encontraron iconos',
  pickerIconsHint: (shown, total) =>
    `Mostrando ${shown} de ${total} iconos — escribe para buscar más`,

  categories: {
    smileys_people: 'Emoticonos y personas',
    animals_nature: 'Animales y naturaleza',
    food_drink: 'Comida y bebida',
    travel_places: 'Viajes y lugares',
    activities: 'Actividades',
    objects: 'Objetos',
    symbols: 'Símbolos',
    flags: 'Banderas',
  },

  placeholderAddIcon: 'Añadir icono',

  settingsFrontmatterKeyName: 'Clave de propiedad del frontmatter',
  settingsFrontmatterKeyDesc:
    'La propiedad del frontmatter YAML donde se guarda el icono de la nota (p. ej. icon: "🚀" o icon: "lucide-rocket").',
  settingsIconSizeName: 'Tamaño del icono',
  settingsIconSizeDesc:
    'Tamaño del icono mostrado sobre el título de la nota, en píxeles.',
  settingsHoverName: 'Mostrar el botón «Añadir icono» solo al pasar el cursor',
  settingsHoverDesc:
    'Cuando está activado, el botón «Añadir icono» sobre el título permanece oculto hasta que pasas el cursor por el área del título (solo escritorio).',
  settingsExplorerName: 'Mostrar iconos en el explorador de archivos',
  settingsExplorerDesc:
    'Mostrar los iconos de las notas en la barra lateral del explorador de archivos.',
  settingsTabsName: 'Mostrar iconos en las pestañas',
  settingsTabsDesc: 'Mostrar los iconos de las notas en los títulos de las pestañas.',
  settingsHidePropName: 'Ocultar la propiedad del icono en la página',
  settingsHidePropDesc:
    'Oculta la propiedad del icono de la vista de Propiedades de la nota, para que no sature la página.',
  settingsMigrateName: 'Migrar las notas existentes al cambiar la clave',
  settingsMigrateDesc:
    'Cuando está activado, cambiar el nombre de la clave de arriba renombra la propiedad en todas las notas que usan la clave antigua (se conservan los valores de los iconos). Cuando está desactivado, la nueva clave solo se aplica a los cambios futuros y las propiedades existentes no se tocan.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'nota usa',
      other: 'notas usan',
    })} actualmente «${key}» y ${plural(L, count, {
      one: 'se modificaría',
      other: 'se modificarían',
    })} si renombras la clave.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: «${oldKey}» → «${newKey}» renombrado en ${count} ${plural(L, count, {
      one: 'archivo',
      other: 'archivos',
    })}.`,

  pickerTabImage: 'Imagen',
  pickerUploadImage: 'Subir imagen',
  pickerDeleteImage: 'Eliminar imagen',
  pickerImageLoadError: 'No se pudo cargar esa imagen.',
  cropZoomIn: 'Acercar',
  cropZoomOut: 'Alejar',
  cropApply: 'Recortar y aplicar',
  cropCancel: 'Cancelar',
  cropCornersSquare: 'Esquinas cuadradas',
  cropCornersRounded: 'Esquinas redondeadas',
  cropCornersCircle: 'Círculo',
  menuPropertyIconInherited: 'Heredado de una carpeta superior',
  settingsCustomImagesHeading: 'Imágenes personalizadas',
  settingsCleanupImagesName: 'Limpiar imágenes no utilizadas',
  settingsCleanupImagesDesc:
    'Eliminar las imágenes de iconos subidas que ya no están referenciadas por ninguna nota o carpeta. Se almacenan en una carpeta oculta dentro de tu directorio de configuración de Obsidian.',
  settingsCleanupImagesButton: 'Limpiar',
  noticeCleanedImages: (count) =>
    `Facet Icons: ${count} ${plural(L, count, {
      one: 'imagen no utilizada eliminada',
      other: 'imágenes no utilizadas eliminadas',
    })}.`,
  menuRemoveIcon: 'Quitar icono',
  menuAddPropertyIcon: 'Añadir icono de propiedad',
  menuChangePropertyIcon: 'Cambiar icono de propiedad',
  menuRemovePropertyIcon: 'Quitar icono de propiedad',
  menuAddFolderIcon: 'Añadir icono de carpeta',
  menuChangeFolderIcon: 'Cambiar icono de carpeta',
  menuRemoveFolderIcon: 'Quitar icono de carpeta',
  settingsPropertyIconsHeading: 'Iconos de propiedad',
  settingsPropertyIconsName: 'Mostrar iconos de propiedad personalizados',
  settingsPropertyIconsDesc:
    'Asigna iconos personalizados a las propiedades del frontmatter por carpeta. Haz clic derecho en el icono de una propiedad para establecer uno. Las asignaciones se guardan en un archivo oculto y editable a mano ".facet-settings.yaml" dentro de la carpeta.',
  settingsMergeAncestorsName: 'Heredar los iconos de propiedad de las carpetas superiores',
  settingsMergeAncestorsDesc:
    'Cuando está activado, una carpeta hereda los iconos de propiedad de sus carpetas superiores (una carpeta más profunda los anula, y la raíz de la bóveda actúa como valor predeterminado global). Cuando está desactivado, solo se aplica la carpeta más cercana a la nota que tenga ajustes.',
};
