import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'Enviar comentarios',
  lead: 'Envíenos informes de errores, solicitudes de características o preguntas previas a la instalación, incluso si MediaDeck no se inicia o escribe desde otro dispositivo.',
  appTipTitle: 'Si la aplicación está abierta',
  appTipBody:
    'Si los envía desde «Menu» → «Ayuda» → «Enviar comentarios» en MediaDeck, podrá adjuntar fácilmente el sistema operativo, la versión de la aplicación, estadísticas numéricas de la biblioteca y registros recientes.',
  categoryLabel: 'Tipo',
  required: 'Obligatorio',
  optional: 'Opcional',
  categories: [
    {
      value: 'BugReport',
      label: 'Informe de error',
      hint: 'Fallos, errores o cierres inesperados',
    },
    {
      value: 'FeatureRequest',
      label: 'Solicitud de característica',
      hint: 'Ideas de funciones nuevas o mejoras',
    },
    { value: 'Other', label: 'Pregunta u otro asunto', hint: 'Consultas de uso o previas' },
  ],
  titleLabel: 'Asunto',
  titlePlaceholder: 'Ej.: La aplicación se cierra al reproducir un vídeo',
  descriptionLabel: 'Detalles',
  descriptionPlaceholder:
    'Describa lo ocurrido, los pasos para reproducirlo, los detalles de su solicitud o su pregunta.',
  environmentLabel: 'Entorno',
  environmentPlaceholder: 'Ej.: Windows 11 24H2 / MediaDeck v1.x.x',
  contactLabel: 'Contacto',
  contactPlaceholder: 'Ej.: Dirección de correo electrónico, cuenta de GitHub o de X',
  screenshotLabel: 'Captura de pantalla',
  screenshotHint: 'PNG / JPEG / GIF / WebP / BMP (máx. 10 MB)',
  dropPrompt: 'Haga clic para seleccionar una imagen o arrástrela aquí',
  removeScreenshot: 'Quitar imagen',
  screenshotInvalidType: 'Formato de imagen no compatible. Seleccione PNG, JPEG, GIF, WebP o BMP.',
  screenshotTooLarge: 'La imagen supera los 10 MB. Seleccione otra imagen más pequeña.',
  screenshotReadError: 'No se pudo leer la imagen seleccionada.',
  turnstileLabel: 'Verificación antispam',
  turnstileLoadFailed:
    'No se pudo cargar el componente de verificación. Compruebe su bloqueador de anuncios y vuelva a cargar la página.',
  turnstileExpired: 'La verificación ha caducado. Vuelva a completarla.',
  submit: 'Enviar comentarios',
  submitting: 'Enviando...',
  validationRequired: 'Escriba el asunto y los detalles.',
  validationTurnstile: 'Complete la verificación antispam.',
  errorRateLimit: 'Se ha alcanzado el límite de envíos. Espere un minuto y vuelva a intentarlo.',
  errorTooLarge: 'Los datos enviados son demasiado grandes. Reduzca el tamaño de la captura.',
  errorBadRequest: 'Compruebe los datos introducidos e inténtelo de nuevo.',
  errorGeneric: 'Error de envío. Inténtelo de nuevo más tarde.',
  errorNetwork: 'Se ha producido un error de red. Compruebe la conexión y vuelva a intentarlo.',
  successTitle: 'Comentarios recibidos',
  successBody:
    'Gracias por su informe o sugerencia. Nos ayudará a seguir desarrollando y mejorando MediaDeck.',
  sendAnother: 'Enviar otros comentarios',
  backHome: 'Volver al inicio',
  privacyNote:
    'Los datos enviados se notifican al desarrollador y solo se usan para mejorar el producto.',
  privacyLink: 'Política de privacidad',
}

export default feedback
