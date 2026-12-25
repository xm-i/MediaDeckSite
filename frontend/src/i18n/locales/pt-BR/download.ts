import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Baixar',
  lead: 'O MediaDeck é gratuito. Ele está disponível na Microsoft Store e em versão portátil (zip), com os mesmos recursos.',
  latest: (version, date) => `Versão mais recente ${version} (publicada em ${date})`,
  changelog: 'Notas de versão',
  storeTitle: 'Microsoft Store',
  storeRecommended: 'Recomendado',
  storeButton: 'Obter na Microsoft Store',
  storePoints: [
    'Basta instalar pela Store e começar a usar',
    'Atualize pela Store ou pelo aviso de atualização dentro do aplicativo',
    'Desinstale em “Configurações” → “Aplicativos” do Windows',
  ],
  portableTitle: 'Portátil (zip)',
  portableX64: 'Baixar para x64',
  portableArm64: 'Baixar para ARM64',
  archHint:
    'A maioria dos PCs usa a versão x64. Escolha ARM64 para computadores com processador ARM, como Snapdragon.',
  portablePoints: [
    'Não requer instalação. Extraia o zip e execute MediaDeck.exe',
    'Quando sair uma nova versão, o aplicativo avisa e permite atualizar ali mesmo',
    'Inicie com a opção --base para definir onde a biblioteca (configurações, banco de dados e miniaturas) será salva',
  ],
  smartScreenTitle: 'Se aparecer “O Windows protegeu o computador”',
  smartScreenBody:
    'A versão portátil não tem assinatura de código, então o Microsoft Defender SmartScreen pode exibir um aviso na primeira execução.',
  smartScreenSteps: ['Clique em “Mais informações”', 'Clique em “Executar assim mesmo”'],
  requirementsTitle: 'Requisitos do sistema',
  requirements: [
    { label: 'Sistema', value: 'Windows 10 versão 1809 ou posterior / Windows 11' },
    { label: 'CPU', value: 'x64 ou ARM64' },
    { label: 'Idiomas', value: '11 idiomas (altere no app ou siga o sistema)' },
    { label: 'Preço', value: 'Gratuito (código aberto sob a GNU GPL v3.0)' },
  ],
  sourceTitle: 'Código-fonte',
  sourceBody:
    'O código-fonte está disponível no GitHub. O código de cada versão pode ser obtido pela tag correspondente.',
  sourceLink: 'Repositório no GitHub',
  olderLink: 'Versões anteriores',
}

export default download
