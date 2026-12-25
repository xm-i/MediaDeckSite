import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'Invia feedback',
  lead: 'Inviare segnalazioni di bug, richieste di funzionalità o domande prima di iniziare, anche se MediaDeck non si avvia o da un altro dispositivo.',
  appTipTitle: 'Se MediaDeck è aperto',
  appTipBody:
    "Inviando da “Menu” > “Guida” > “Invia feedback” nell'app è possibile allegare facilmente versione di sistema operativo e app, statistiche numeriche della raccolta e log recenti.",
  categoryLabel: 'Tipo',
  required: 'Obbligatorio',
  optional: 'Facoltativo',
  categories: [
    {
      value: 'BugReport',
      label: 'Segnalazione di bug',
      hint: 'Problemi, errori o arresti anomali',
    },
    {
      value: 'FeatureRequest',
      label: 'Richiesta di funzionalità',
      hint: 'Idee per nuove funzioni o miglioramenti',
    },
    { value: 'Other', label: 'Domanda o altro', hint: "Aiuto sull'uso o richieste generali" },
  ],
  titleLabel: 'Oggetto',
  titlePlaceholder: "Es.: l'app si chiude durante la riproduzione di un video",
  descriptionLabel: 'Dettagli',
  descriptionPlaceholder:
    'Descrivere la situazione, i passaggi per riprodurre il problema, i dettagli della richiesta o la domanda.',
  environmentLabel: 'Ambiente',
  environmentPlaceholder: 'Es.: Windows 11 24H2 / MediaDeck v1.x.x',
  contactLabel: 'Contatto',
  contactPlaceholder: 'Es.: indirizzo email, account GitHub o X',
  screenshotLabel: 'Screenshot',
  screenshotHint: 'PNG / JPEG / GIF / WebP / BMP (max 10 MB)',
  dropPrompt: "Fare clic per selezionare un'immagine o trascinarla qui",
  removeScreenshot: 'Rimuovi immagine',
  screenshotInvalidType: 'Formato immagine non supportato. Selezionare PNG, JPEG, GIF, WebP o BMP.',
  screenshotTooLarge: "L'immagine supera i 10 MB. Selezionare un file più piccolo.",
  screenshotReadError: "Impossibile leggere l'immagine selezionata.",
  turnstileLabel: 'Verifica antispam',
  turnstileLoadFailed:
    'Impossibile caricare il widget di verifica. Controllare eventuali blocchi annunci e ricaricare la pagina.',
  turnstileExpired: 'Verifica scaduta. Ripeterla.',
  submit: 'Invia feedback',
  submitting: 'Invio in corso...',
  validationRequired: "Immettere sia l'oggetto sia i dettagli.",
  validationTurnstile: 'Completare la verifica antispam.',
  errorRateLimit: 'Troppe richieste. Attendere circa un minuto e riprovare.',
  errorTooLarge: 'I dati inviati sono troppo grandi. Ridurre le dimensioni dello screenshot.',
  errorBadRequest: 'Verificare i dati inseriti e riprovare.',
  errorGeneric: 'Impossibile inviare il feedback. Riprovare più tardi.',
  errorNetwork: 'Si è verificato un errore di rete. Verificare la connessione e riprovare.',
  successTitle: 'Feedback ricevuto',
  successBody: 'Grazie per la segnalazione o il suggerimento. Ci aiuterà a migliorare MediaDeck.',
  sendAnother: 'Invia un altro feedback',
  backHome: 'Torna alla home',
  privacyNote:
    'Il contenuto inviato viene trasmesso allo sviluppatore e usato esclusivamente per migliorare MediaDeck.',
  privacyLink: 'Informativa sulla privacy',
}

export default feedback
