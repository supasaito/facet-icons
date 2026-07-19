import { LocaleStrings, plural } from './types';

const L = 'it';

export const it: LocaleStrings = {
  commandOpenPicker: "Apri il selettore di icone per la nota corrente",

  menuAddIcon: 'Aggiungi icona',
  menuChangeIcon: 'Cambia icona',

  pickerSearchPlaceholder: 'Cerca emoji e icone…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Icone',
  pickerRemove: 'Rimuovi',
  pickerNoEmoji: 'Nessuna emoji corrispondente',
  pickerNoIcons: 'Nessuna icona corrispondente',
  pickerIconsHint: (shown, total) =>
    `${shown} di ${total} icone — digita per cercarne altre`,

  categories: {
    smileys_people: 'Faccine e persone',
    animals_nature: 'Animali e natura',
    food_drink: 'Cibo e bevande',
    travel_places: 'Viaggi e luoghi',
    activities: 'Attività',
    objects: 'Oggetti',
    symbols: 'Simboli',
    flags: 'Bandiere',
  },

  placeholderAddIcon: 'Aggiungi icona',

  settingsFrontmatterKeyName: 'Chiave della proprietà frontmatter',
  settingsFrontmatterKeyDesc:
    'La proprietà del frontmatter YAML in cui è memorizzata l\'icona della nota (es. icon: "🚀" o icon: "lucide-rocket").',
  settingsIconSizeName: 'Dimensione icona',
  settingsIconSizeDesc:
    'Dimensione dell\'icona mostrata sopra il titolo della nota, in pixel.',
  settingsHoverName: 'Mostra il pulsante «Aggiungi icona» solo al passaggio del mouse',
  settingsHoverDesc:
    'Se attivo, il pulsante «Aggiungi icona» sopra il titolo resta nascosto finché non passi il mouse sull\'area del titolo (solo desktop).',
  settingsExplorerName: 'Mostra le icone nel gestore file',
  settingsExplorerDesc: 'Mostra le icone delle note nella barra laterale dei file.',
  settingsTabsName: 'Mostra le icone nelle schede',
  settingsTabsDesc: 'Mostra le icone delle note nei titoli delle schede.',
  settingsHidePropName: 'Nascondi la proprietà icona nella pagina',
  settingsHidePropDesc:
    'Nasconde la proprietà icona dalla vista Proprietà della nota, così da non ingombrare la pagina.',
  settingsMigrateName: 'Migra le note esistenti al cambio della chiave',
  settingsMigrateDesc:
    'Se ATTIVO, rinominare la chiave sopra rinomina la proprietà in ogni nota che usa la vecchia chiave (i valori delle icone vengono mantenuti). Se DISATTIVO, la nuova chiave si applica solo alle modifiche future e le proprietà esistenti non vengono toccate.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'nota usa',
      other: 'note usano',
    })} attualmente «${key}» e ${plural(L, count, {
      one: 'verrebbe modificata',
      other: 'verrebbero modificate',
    })} se rinomini la chiave.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: «${oldKey}» → «${newKey}» rinominato in ${count} ${plural(L, count, {
      one: 'file',
      other: 'file',
    })}.`,

  pickerTabImage: 'Immagine',
  pickerUploadImage: 'Carica immagine',
  pickerDeleteImage: 'Elimina immagine',
  pickerImageLoadError: 'Impossibile caricare questa immagine.',
  cropZoomIn: 'Ingrandisci',
  cropZoomOut: 'Riduci',
  cropApply: 'Ritaglia e applica',
  cropCancel: 'Annulla',
  cropCornersSquare: 'Angoli squadrati',
  cropCornersRounded: 'Angoli arrotondati',
  cropCornersCircle: 'Cerchio',
  menuPropertyIconInherited: 'Ereditato da una cartella superiore',
  settingsCustomImagesHeading: 'Immagini personalizzate',
  settingsCleanupImagesName: 'Pulisci le immagini inutilizzate',
  settingsCleanupImagesDesc:
    'Elimina le immagini delle icone caricate che non sono più referenziate da alcuna nota o cartella. Sono memorizzate in una cartella nascosta all\'interno della directory di configurazione di Obsidian.',
  settingsCleanupImagesButton: 'Pulisci',
  noticeCleanedImages: (count) =>
    `Facet Icons: ${count} ${plural(L, count, {
      one: 'immagine inutilizzata rimossa',
      other: 'immagini inutilizzate rimosse',
    })}.`,
  menuRemoveIcon: 'Rimuovi icona',
  menuAddPropertyIcon: 'Aggiungi icona proprietà',
  menuChangePropertyIcon: 'Cambia icona proprietà',
  menuRemovePropertyIcon: 'Rimuovi icona proprietà',
  menuAddFolderIcon: 'Aggiungi icona cartella',
  menuChangeFolderIcon: 'Cambia icona cartella',
  menuRemoveFolderIcon: 'Rimuovi icona cartella',
  settingsPropertyIconsHeading: 'Icone proprietà',
  settingsPropertyIconsName: 'Mostra icone proprietà personalizzate',
  settingsPropertyIconsDesc:
    'Assegna icone personalizzate alle proprietà del frontmatter per cartella. Fai clic destro sull’icona di una proprietà per impostarne una. Le associazioni sono memorizzate in un file nascosto e modificabile a mano ".facet-settings.yaml" all’interno della cartella.',
  settingsMergeAncestorsName: 'Eredita le icone proprietà dalle cartelle superiori',
  settingsMergeAncestorsDesc:
    'Se ATTIVO, una cartella eredita le icone proprietà dalle sue cartelle superiori (una cartella più profonda le sovrascrive e la radice della cassaforte funge da valore predefinito globale). Se DISATTIVO, si applica solo la cartella più vicina alla nota che ha impostazioni.',
};
