import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: 'Encontre qualquer foto ou vídeo entre dezenas de milhares de arquivos.',
  heroLead:
    'O MediaDeck é um gerenciador de mídia gratuito para Windows. Basta adicionar as pastas onde suas fotos, vídeos, PDFs e arquivos compactados já estão para criar uma biblioteca com pesquisa, marcas e mapa, sem mover nem copiar nada.',
  heroMeta: 'Windows 10 (1809) ou posterior · Gratuito · Código aberto (GNU GPL v3.0) · 11 idiomas',
  heroPreviewThemeLabel: 'Tema da prévia',
  heroThemeLight: 'Claro',
  heroThemeDark: 'Escuro',
  download: 'Baixar',
  readDocs: 'Ler a documentação',
  heroShotAlt:
    'Janela principal do MediaDeck: lista de pastas à esquerda, miniaturas das fotos no centro e detalhes e marcas do arquivo selecionado à direita.',
  featuresTitle: 'Recursos principais',
  featuresLead:
    'Você pode navegar, pesquisar e marcar mesmo enquanto os arquivos ainda carregam, para que bibliotecas com dezenas de milhares de itens não travem. Os arquivos ficam nas suas pastas, e a biblioteca (banco de dados e miniaturas) permanece no seu PC.',
  showcases: {
    search: {
      title: 'Pesquise do jeito que você pensa',
      lead: 'Combine marcas, pastas, álbuns e palavras-chave diretamente na barra de pesquisa.',
      points: [
        'As condições de uma linha são combinadas com AND; linhas adicionadas com “+ OR” usam OR',
        'Clique com o botão direito em um token ou digite -palavra para omitir resultados',
        'Use prop. para comparar resolução, classificação, tamanho, data da foto, duração e mais',
        'Salve pesquisas frequentes como álbuns inteligentes que sempre mostram os resultados atuais',
        'Salve ordenações e filtros como predefinições e alterne com um clique',
      ],
      docsLabel: 'Como pesquisar',
      shotAlts: [
        'Barra de pesquisa com duas linhas: a marca waterfalls e a palavra-chave japan, com as fotos que correspondem a qualquer uma delas listadas abaixo.',
      ],
    },
    tags: {
      title: 'Marcas que entendem variações de escrita',
      lead: 'Adicione pronúncia e aliases a uma marca para que “Mt. Fuji”, “Fujisan” e “富士山” encontrem sempre a mesma.',
      points: [
        'Organize marcas em categorias e crie hierarquias (Animal > Gato); pesquisar pela marca pai também encontra as filhas',
        'Adicione marcas a vários arquivos de uma vez, com sugestões enquanto você digita',
        'Use classificações e descrições para pesquisar e ordene por classificação',
      ],
      docsLabel: 'Como usar marcas',
      shotAlts: [
        'Gerenciador de marcas editando a marca Mt. Fuji, com uma marca pai e dois aliases com pronúncia.',
      ],
    },
    map: {
      title: 'Veja onde suas fotos foram tiradas',
      lead: 'Os dados de localização são lidos das suas fotos e exibidos em um mapa.',
      points: [
        'Fotos próximas são agrupadas e se separam quando você amplia o mapa',
        'Com “Listar esta área”, você vê apenas as fotos da região visível no mapa',
        'Defina o local de fotos sem coordenadas clicando com o botão direito no mapa; o dado fica só na biblioteca e não altera o arquivo',
      ],
      docsLabel: 'Como usar o mapa',
      shotAlts: [
        'Mapa com pinos de fotos agrupados por quantidade em cada local e o botão “List items in this area” no canto superior direito.',
      ],
    },
    views: {
      title: 'Tenha visão geral de grandes bibliotecas',
      lead: 'Agrupe por data, pasta, resolução, tamanho, classificação e mais, e pule direto para qualquer grupo pela lista à direita.',
      points: [
        'Alterne quando quiser entre os modos grade, lista, detalhes e mapa',
        'Guias e várias janelas como em um navegador; cada guia lembra sua pesquisa, ordenação e layout',
        'No modo detalhes, use zoom, F11 para tela cheia e F5 para apresentação de slides',
      ],
      docsLabel: 'Tela e operações básicas',
      shotAlts: [
        'Miniaturas agrupadas por classificação, com a lista de grupos e suas contagens à direita.',
      ],
    },
    'web-viewer': {
      title: 'Navegue também pelo celular',
      lead: 'Inicie o Visualizador web e leia o código QR para abrir sua biblioteca no navegador do celular ou tablet. Não é preciso instalar nenhum aplicativo.',
      points: [
        'Veja fotos e vídeos e leia arquivos compactados e PDFs página por página',
        'Formatos que o navegador não exibe, como HEIC, RAW, MKV e WMV, são convertidos na hora',
        'Somente dispositivos na mesma rede local podem se conectar; PIN e HTTPS estão disponíveis',
      ],
      docsLabel: 'Como usar o Visualizador web',
      shotAlts: ['Visualizador web do MediaDeck aberto no navegador de um celular.'],
    },
    tidy: {
      title: 'Mantenha a biblioteca organizada',
      lead: 'Encontre arquivos idênticos mesmo com nomes diferentes e identifique arquivos movidos ou excluídos no Explorador de Arquivos.',
      points: [
        'O Detector de arquivos duplicados agrupa arquivos idênticos para você mover os extras para a Lixeira',
        'Movimentações, renomeações e exclusões feitas fora do app são detectadas, e você escolhe o que aplicar',
        'Em Estatísticas, veja arquivos sem marcas ou sem classificação e clique para listá-los',
      ],
      docsLabel: 'Como usar as ferramentas',
      shotAlts: [
        'Detector de arquivos duplicados exibindo grupos de arquivos idênticos.',
        'Lista de arquivos adicionados, movidos ou excluídos fora do MediaDeck.',
      ],
    },
  },
  featureTabs: {
    search: 'Pesquisa',
    tags: 'Marcas',
    map: 'Mapa',
    views: 'Visualização',
  },
  moreTitle: 'Outros recursos',
  moreLead: 'Pequenos detalhes que facilitam a organização no dia a dia.',
  more: [
    {
      title: 'Abrir a partir da miniatura',
      body: 'Reproduza vídeos no momento da miniatura ou abra PDFs e arquivos compactados na página usada nela. Programas externos também podem receber essa posição.',
    },
    {
      title: 'Controles de vídeo',
      body: 'Velocidade de reprodução, avanços de 10 segundos, repetição A-B, faixas de áudio e legendas, e captura de imagem estática.',
    },
    {
      title: 'Ler arquivos compactados',
      body: 'Vire páginas de imagens dentro de ZIP, 7z e RAR com PageUp / PageDown, sem precisar extrair.',
    },
    {
      title: 'Operações de arquivo',
      body: 'Renomeie com F2, mova entre pastas da biblioteca ou envie para a Lixeira. Ao renomear ou mover entre pastas da biblioteca, classificações e marcas são preservadas.',
    },
    {
      title: 'Para outros aplicativos',
      body: 'Arraste arquivos para o Explorador de Arquivos ou outros apps para copiá-los, ou copie a própria imagem ou seu caminho.',
    },
    {
      title: 'Soltar para adicionar',
      body: 'Arraste arquivos ou pastas para adicionar a pasta correspondente à biblioteca e iniciar a verificação.',
    },
    {
      title: 'Escolher miniaturas',
      body: 'Defina qualquer quadro de um vídeo ou página de um PDF como miniatura, ou regenere tudo em massa.',
    },
    {
      title: 'Atalhos de teclado',
      body: 'Ctrl+F para pesquisar, Ctrl+T para nova guia, Alt+← para voltar na pesquisa anterior e muito mais.',
    },
    {
      title: 'Atualização pelo próprio app',
      body: 'Tanto a versão da Microsoft Store quanto a portátil avisam quando há uma nova versão e permitem atualizar no próprio aplicativo.',
    },
  ],
  appearanceTitle: 'Visual integrado ao Windows',
  appearanceLead:
    'Design Fluent com temas claro e escuro que seguem a configuração do Windows, cinco cores de destaque à escolha e interface em 11 idiomas.',
  appearanceShotAlt: 'Janelas do MediaDeck exibidas nos temas claro e escuro.',
  mediaTitle: 'Arquivos compatíveis',
  mediaLead: 'Fotos, vídeos, PDFs e arquivos compactados em uma única biblioteca.',
  mediaHead: { kind: 'Tipo', formats: 'Formatos', note: 'Observações' },
  media: [
    {
      kind: 'Imagens',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm e outros',
      note: 'Data da foto, câmera, localização e mais são lidos automaticamente',
    },
    {
      kind: 'Vídeos',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV e outros formatos compatíveis com o FFmpeg',
      note: 'Escolha qualquer quadro como miniatura',
    },
    { kind: 'PDF', formats: 'PDF', note: 'Visualização de páginas e miniaturas' },
    {
      kind: 'Arquivos compactados',
      formats: 'ZIP, 7z, RAR',
      note: 'Uma imagem interna vira a miniatura e você vira as páginas sem extrair',
    },
  ],
  mediaNote:
    'WebP, PSD, formatos RAW de câmera (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF e RW2), 7z e RAR já vêm incluídos por padrão em novas instalações. Se você atualizou de uma versão anterior ou quer verificar outros formatos, adicione suas extensões em “Extensões incluídas” nas configurações.',
  specsTitle: 'Requisitos do sistema',
  specsLead: 'Os passos de instalação e uso estão detalhados na documentação.',
  specs: [
    { label: 'Sistema', value: 'Windows 10 (1809) ou posterior / Windows 11 (x64, ARM64)' },
    { label: 'Obtenção', value: 'Microsoft Store ou versão portátil (zip)' },
    {
      label: 'Idiomas',
      value:
        'Português do Brasil, inglês, japonês, chinês simplificado, chinês tradicional, coreano, alemão, espanhol, francês, russo e italiano',
    },
    { label: 'Licença', value: 'Gratuito e de código aberto (GNU GPL v3.0)' },
  ],
  creditTemplate:
    'As fotos e os vídeos de exemplo nas capturas de tela são do {commons} (CC BY, CC BY-SA, CC0 ou domínio público). Veja os autores e as licenças na {credits}.',
  creditLink: 'lista de créditos',
}

export default home
