import { LocaleStrings, plural } from './types';

const L = 'pt-BR';

export const ptBR: LocaleStrings = {
  commandOpenPicker: 'Abrir o seletor de ícones para a nota atual',

  menuAddIcon: 'Adicionar ícone',
  menuChangeIcon: 'Alterar ícone',

  pickerSearchPlaceholder: 'Pesquisar emojis e ícones…',
  pickerTabEmoji: 'Emoji',
  pickerTabIcons: 'Ícones',
  pickerRemove: 'Remover',
  pickerNoEmoji: 'Nenhum emoji encontrado',
  pickerNoIcons: 'Nenhum ícone encontrado',
  pickerIconsHint: (shown, total) =>
    `${shown} de ${total} ícones — digite para buscar mais`,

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
    'A propriedade do frontmatter YAML onde o ícone da nota é armazenado (ex.: icon: "🚀" ou icon: "lucide-rocket").',
  settingsIconSizeName: 'Tamanho do ícone',
  settingsIconSizeDesc: 'Tamanho do ícone exibido acima do título da nota, em pixels.',
  settingsHoverName: 'Mostrar o botão «Adicionar ícone» apenas ao passar o mouse',
  settingsHoverDesc:
    'Quando ativado, o botão «Adicionar ícone» acima do título fica oculto até você passar o mouse sobre a área do título (apenas desktop).',
  settingsExplorerName: 'Mostrar ícones no gerenciador de arquivos',
  settingsExplorerDesc: 'Exibir os ícones das notas na barra lateral de arquivos.',
  settingsTabsName: 'Mostrar ícones nas abas',
  settingsTabsDesc: 'Exibir os ícones das notas nos títulos das abas.',
  settingsHidePropName: 'Ocultar a propriedade do ícone na página',
  settingsHidePropDesc:
    'Oculta a propriedade do ícone da exibição de Propriedades da nota, para não poluir a página.',
  settingsMigrateName: 'Migrar as notas existentes ao mudar a chave',
  settingsMigrateDesc:
    'Quando LIGADO, renomear a chave acima renomeia a propriedade em todas as notas que usam a chave antiga (os valores dos ícones são preservados). Quando DESLIGADO, a nova chave se aplica apenas a alterações futuras e as propriedades existentes não são alteradas.',
  settingsMigrateWarning: (count, key) =>
    `⚠ ${count} ${plural(L, count, {
      one: 'nota usa',
      other: 'notas usam',
    })} atualmente «${key}» e ${plural(L, count, {
      one: 'seria modificada',
      other: 'seriam modificadas',
    })} se você renomear a chave.`,

  noticeMigrated: (oldKey, newKey, count) =>
    `Facet Icons: «${oldKey}» → «${newKey}» renomeado em ${count} ${plural(L, count, {
      one: 'arquivo',
      other: 'arquivos',
    })}.`,

  pickerTabImage: 'Imagem',
  pickerUploadImage: 'Enviar imagem',
  pickerDeleteImage: 'Excluir imagem',
  pickerImageLoadError: 'Não foi possível carregar essa imagem.',
  cropZoomIn: 'Aproximar',
  cropZoomOut: 'Afastar',
  cropApply: 'Recortar e aplicar',
  cropCancel: 'Cancelar',
  cropCornersSquare: 'Cantos quadrados',
  cropCornersRounded: 'Cantos arredondados',
  cropCornersCircle: 'Círculo',
  menuPropertyIconInherited: 'Herdado de uma pasta superior',
  settingsCustomImagesHeading: 'Imagens personalizadas',
  settingsCleanupImagesName: 'Limpar imagens não utilizadas',
  settingsCleanupImagesDesc:
    'Exclui as imagens de ícones enviadas que não são mais referenciadas por nenhuma nota ou pasta. Armazenadas em uma pasta oculta dentro do diretório de configuração do Obsidian.',
  settingsCleanupImagesButton: 'Limpar',
  noticeCleanedImages: (count) =>
    `Facet Icons: ${count} ${plural(L, count, {
      one: 'imagem não utilizada removida',
      other: 'imagens não utilizadas removidas',
    })}.`,
  menuRemoveIcon: 'Remover ícone',
  menuAddPropertyIcon: 'Adicionar ícone de propriedade',
  menuChangePropertyIcon: 'Alterar ícone de propriedade',
  menuRemovePropertyIcon: 'Remover ícone de propriedade',
  menuAddFolderIcon: 'Adicionar ícone de pasta',
  menuChangeFolderIcon: 'Alterar ícone de pasta',
  menuRemoveFolderIcon: 'Remover ícone de pasta',
  settingsPropertyIconsHeading: 'Ícones de propriedade',
  settingsPropertyIconsName: 'Mostrar ícones de propriedade personalizados',
  settingsPropertyIconsDesc:
    'Atribua ícones personalizados às propriedades do frontmatter por pasta. Clique com o botão direito no ícone de uma propriedade para definir um. As associações são armazenadas em um arquivo oculto e editável à mão ".facet-settings.yaml" dentro da pasta.',
  settingsMergeAncestorsName: 'Herdar os ícones de propriedade das pastas superiores',
  settingsMergeAncestorsDesc:
    'Quando LIGADO, uma pasta herda os ícones de propriedade das suas pastas superiores (uma pasta mais profunda os substitui e a raiz do cofre funciona como padrão global). Quando DESLIGADO, aplica-se apenas a pasta mais próxima da nota que tenha configurações.',
};
