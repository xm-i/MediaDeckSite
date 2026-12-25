import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'Enviar feedback',
  lead: 'Envie relatórios de bugs, solicitações de recursos ou dúvidas antes de começar, mesmo se o MediaDeck não abrir ou a partir de outro dispositivo.',
  appTipTitle: 'Se o MediaDeck estiver aberto',
  appTipBody:
    'Enviar por “Menu” → “Ajuda” → “Enviar comentários” no aplicativo facilita anexar a versão do sistema e do app, estatísticas apenas numéricas da biblioteca e logs recentes.',
  categoryLabel: 'Tipo',
  required: 'Obrigatório',
  optional: 'Opcional',
  categories: [
    { value: 'BugReport', label: 'Relatório de bug', hint: 'Problemas, erros ou travamentos' },
    {
      value: 'FeatureRequest',
      label: 'Solicitação de recurso',
      hint: 'Ideias de novos recursos ou melhorias',
    },
    { value: 'Other', label: 'Dúvida ou outro assunto', hint: 'Ajuda de uso ou dúvidas gerais' },
  ],
  titleLabel: 'Assunto',
  titlePlaceholder: 'Ex.: O aplicativo fecha ao reproduzir um vídeo',
  descriptionLabel: 'Detalhes',
  descriptionPlaceholder:
    'Descreva o que aconteceu, as etapas para reproduzir, os detalhes da solicitação ou a sua dúvida.',
  environmentLabel: 'Ambiente',
  environmentPlaceholder: 'Ex.: Windows 11 24H2 / MediaDeck v1.x.x',
  contactLabel: 'Contato',
  contactPlaceholder: 'Ex.: Endereço de email, conta do GitHub ou do X',
  screenshotLabel: 'Captura de tela',
  screenshotHint: 'PNG / JPEG / GIF / WebP / BMP (até 10 MB)',
  dropPrompt: 'Clique para selecionar uma imagem ou solte-a aqui',
  removeScreenshot: 'Remover imagem',
  screenshotInvalidType: 'Formato de imagem sem suporte. Selecione PNG, JPEG, GIF, WebP ou BMP.',
  screenshotTooLarge: 'A imagem ultrapassa o limite de 10 MB. Escolha um arquivo menor.',
  screenshotReadError: 'Falha ao ler a imagem selecionada.',
  turnstileLabel: 'Verificação antispam',
  turnstileLoadFailed:
    'Falha ao carregar o widget de verificação. Verifique seus bloqueadores e recarregue a página.',
  turnstileExpired: 'A verificação expirou. Conclua-a novamente.',
  submit: 'Enviar feedback',
  submitting: 'Enviando...',
  validationRequired: 'Preencha o assunto e os detalhes.',
  validationTurnstile: 'Conclua a verificação antispam.',
  errorRateLimit: 'Muitas solicitações. Aguarde cerca de um minuto e tente novamente.',
  errorTooLarge: 'Os dados enviados são grandes demais. Reduza o tamanho da captura de tela.',
  errorBadRequest: 'Verifique os dados informados e tente novamente.',
  errorGeneric: 'Falha ao enviar o feedback. Tente novamente mais tarde.',
  errorNetwork: 'Ocorreu um erro de rede. Verifique sua conexão e tente novamente.',
  successTitle: 'Feedback recebido',
  successBody:
    'Obrigado por enviar seu relato ou sugestão. Ele nos ajudará a melhorar o MediaDeck.',
  sendAnother: 'Enviar outro feedback',
  backHome: 'Voltar para o início',
  privacyNote:
    'O conteúdo enviado é encaminhado ao desenvolvedor e usado apenas para melhorar o MediaDeck.',
  privacyLink: 'Política de privacidade',
}

export default feedback
