import { LocaleStrings, plural } from './types';

const L = 'pt';

export const pt: LocaleStrings = {
  commandOpenPicker: 'Abrir o seletor de ícones para a nota atual',

  menuAddIcon: 'Adicionar ícone',
  menuChangeIcon: 'Alterar ícone',

  pickerSearchPlaceholder: 'Pesquisar emojis e ícones…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ícones',
  pickerRemove: 'Remover',
  pickerNoEmoji: 'Nenhum emoji correspondente',
  pickerNoIcons: 'Nenhum ícone correspondente',
  pickerIconsHint: (shown, total) =>
    `${shown} de ${total} ícones — escreva para procurar mais`,

  categories: {
    smileys_people: 'Emojis e pessoas',
    animals_nature: 'Animais e natureza',
    food_drink: 'Comida e bebida',
    travel_places: 'Viagens e lugares',
    activities: 'Atividades',
    objects: 'Objetos',
    symbols: 'Símbolos',
    flags: 'Bandeiras',
  },

  placeholderAddIcon: 'Adicionar ícone',

  settingsFrontmatterKeyName: 'Chave da propriedade do frontmatter',
  settingsFrontmatterKeyDesc:
    'A propriedade do frontmatter YAML onde o ícone da nota é guardado (ex.: icon: "🚀" ou icon: "lucide-rocket").',
  settingsIconSizeName: 'Tamanho do ícone',
  settingsIconSizeDesc: 'Tamanho do ícone mostrado acima do título da nota, em píxeis.',
  settingsHoverName: 'Mostrar o botão «Adicionar ícone» apenas ao passar o rato',
  settingsHoverDesc:
    'Quando ativado, o botão «Adicionar ícone» acima do título fica oculto até passar o rato sobre a área do título (apenas computador).',
  settingsExplorerName: 'Mostrar ícones no explorador de ficheiros',
  settingsExplorerDesc: 'Mostrar os ícones das notas na barra lateral de ficheiros.',
  settingsTabsName: 'Mostrar ícones nos separadores',
  settingsTabsDesc: 'Mostrar os ícones das notas nos títulos dos separadores.',
  settingsHidePropName: 'Ocultar a propriedade do ícone na página',
  settingsHidePropDesc:
    'Oculta a propriedade do ícone da vista de Propriedades da nota, para não sobrecarregar a página.',
  settingsMigrateName: 'Migrar as notas existentes ao mudar a chave',
  settingsMigrateDesc:
    'Quando ATIVO, renomear a chave acima renomeia a propriedade em todas as notas que usam a chave antiga (os valores dos ícones são preservados). Quando INATIVO, a nova chave aplica-se apenas a alterações futuras e as propriedades existentes não são tocadas.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'nota usa',
      other: 'notas usam',
    })} atualmente «${key}» e ${plural(L, count, {
      one: 'seria modificada',
      other: 'seriam modificadas',
    })} se renomear a chave.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: «${oldKey}» → «${newKey}» renomeado em ${count} ${plural(L, count, {
      one: 'ficheiro',
      other: 'ficheiros',
    })}.`,

  pickerTabImage: 'Imagem',
  pickerUploadImage: 'Carregar imagem',
  pickerDeleteImage: 'Eliminar imagem',
  pickerImageLoadError: 'Não foi possível carregar essa imagem.',
  cropZoomIn: 'Aumentar zoom',
  cropZoomOut: 'Diminuir zoom',
  cropApply: 'Recortar e aplicar',
  cropCancel: 'Cancelar',
  menuPropertyIconInherited: 'Herdado de uma pasta superior',
  settingsCustomImagesHeading: 'Imagens personalizadas',
  settingsCleanupImagesName: 'Limpar imagens não utilizadas',
  settingsCleanupImagesDesc:
    'Elimina as imagens de ícones carregadas que já não são referenciadas por nenhuma nota ou pasta. Guardadas numa pasta oculta dentro do diretório de configuração do Obsidian.',
  settingsCleanupImagesButton: 'Limpar',
  noticeCleanedImages: (count) =>
    `Facet Icons: ${count} ${plural(L, count, {
      one: 'imagem não utilizada removida',
      other: 'imagens não utilizadas removidas',
    })}.`,
};
