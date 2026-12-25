import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'Feedback senden',
  lead: 'Melden Sie Fehler, schlagen Sie neue Funktionen vor oder stellen Sie Fragen vor dem Einstieg – auch wenn MediaDeck nicht startet oder von einem anderen Gerät aus.',
  appTipTitle: 'Wenn MediaDeck läuft',
  appTipBody:
    'Über „Menu“ → „Hilfe“ → „Feedback senden“ direkt in der App können Sie Betriebssystem, App-Version, rein numerische Bibliotheksstatistiken und aktuelle Protokolle ganz einfach anhängen.',
  categoryLabel: 'Kategorie',
  required: 'Erforderlich',
  optional: 'Optional',
  categories: [
    { value: 'BugReport', label: 'Fehlerbericht', hint: 'Probleme, Fehler oder Abstürze' },
    {
      value: 'FeatureRequest',
      label: 'Funktionswunsch',
      hint: 'Neue Funktionen oder Verbesserungen',
    },
    {
      value: 'Other',
      label: 'Frage / Sonstiges',
      hint: 'Hilfe zur Bedienung oder allgemeine Anfragen',
    },
  ],
  titleLabel: 'Betreff',
  titlePlaceholder: 'z. B. App schließt sich bei der Videowiedergabe',
  descriptionLabel: 'Details',
  descriptionPlaceholder:
    'Beschreiben Sie das Problem, die Schritte zum Reproduzieren, die Details Ihres Wunsches oder Ihre Frage.',
  environmentLabel: 'Umgebung',
  environmentPlaceholder: 'z. B. Windows 11 24H2 / MediaDeck v1.x.x',
  contactLabel: 'Kontakt',
  contactPlaceholder: 'z. B. E-Mail-Adresse, GitHub- oder X-Benutzername',
  screenshotLabel: 'Screenshot',
  screenshotHint: 'PNG / JPEG / GIF / WebP / BMP (max. 10 MB)',
  dropPrompt: 'Klicken, um ein Bild auszuwählen, oder hier ablegen',
  removeScreenshot: 'Bild entfernen',
  screenshotInvalidType:
    'Nicht unterstütztes Bildformat. Bitte wählen Sie PNG, JPEG, GIF, WebP oder BMP.',
  screenshotTooLarge: 'Das Bild überschreitet 10 MB. Bitte wählen Sie eine kleinere Datei.',
  screenshotReadError: 'Das ausgewählte Bild konnte nicht gelesen werden.',
  turnstileLabel: 'Spamschutz-Prüfung',
  turnstileLoadFailed:
    'Das Prüf-Widget konnte nicht geladen werden. Prüfen Sie Ihren Werbeblocker und laden Sie die Seite neu.',
  turnstileExpired: 'Die Prüfung ist abgelaufen. Bitte bestätigen Sie sie erneut.',
  submit: 'Feedback senden',
  submitting: 'Wird gesendet...',
  validationRequired: 'Bitte geben Sie Betreff und Details ein.',
  validationTurnstile: 'Bitte schließen Sie die Spamschutz-Prüfung ab.',
  errorRateLimit:
    'Zu viele Anfragen. Bitte warten Sie etwa eine Minute und versuchen Sie es erneut.',
  errorTooLarge:
    'Die gesendeten Daten sind zu groß. Bitte verwenden Sie einen kleineren Screenshot.',
  errorBadRequest: 'Bitte prüfen Sie Ihre Eingaben und versuchen Sie es erneut.',
  errorGeneric: 'Das Feedback konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.',
  errorNetwork:
    'Ein Netzwerkfehler ist aufgetreten. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
  successTitle: 'Feedback erhalten',
  successBody:
    'Vielen Dank für Ihren Bericht oder Ihren Hinweis. Ihr Feedback hilft uns, MediaDeck zu verbessern.',
  sendAnother: 'Weiteres Feedback senden',
  backHome: 'Zurück zur Startseite',
  privacyNote:
    'Ihre Angaben werden an den Entwickler gesendet und ausschließlich zur Verbesserung von MediaDeck verwendet.',
  privacyLink: 'Datenschutz',
}

export default feedback
