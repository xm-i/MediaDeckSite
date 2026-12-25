import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'Envoyer des commentaires',
  lead: 'Signalez un bogue, demandez une fonctionnalité ou posez une question avant d’installer MediaDeck, même si l’application ne démarre pas ou depuis un autre appareil.',
  appTipTitle: 'Si MediaDeck est en cours d’exécution',
  appTipBody:
    'En envoyant vos commentaires depuis Menu → Aide → Envoyer des commentaires dans l’application, vous pouvez facilement joindre votre système, la version de MediaDeck, des statistiques numériques uniquement et les journaux récents.',
  categoryLabel: 'Catégorie',
  required: 'Obligatoire',
  optional: 'Facultatif',
  categories: [
    { value: 'BugReport', label: 'Rapport de bogue', hint: 'Problèmes, erreurs ou plantages' },
    {
      value: 'FeatureRequest',
      label: 'Demande de fonctionnalité',
      hint: 'Nouvelles fonctions ou améliorations',
    },
    {
      value: 'Other',
      label: 'Question / Autre',
      hint: 'Aide à l’utilisation ou questions diverses',
    },
  ],
  titleLabel: 'Objet',
  titlePlaceholder: 'Ex. : L’application se ferme lors de la lecture d’une vidéo',
  descriptionLabel: 'Détails',
  descriptionPlaceholder:
    'Décrivez la situation, les étapes pour reproduire le problème, les détails de votre demande ou votre question.',
  environmentLabel: 'Environnement',
  environmentPlaceholder: 'Ex. : Windows 11 24H2 / MediaDeck v1.x.x',
  contactLabel: 'Contact',
  contactPlaceholder: 'Ex. : Adresse e-mail, compte GitHub ou X',
  screenshotLabel: 'Capture d’écran',
  screenshotHint: 'PNG / JPEG / GIF / WebP / BMP (10 Mo max.)',
  dropPrompt: 'Cliquez pour sélectionner une image ou déposez-la ici',
  removeScreenshot: 'Supprimer l’image',
  screenshotInvalidType:
    'Format d’image non pris en charge. Veuillez sélectionner PNG, JPEG, GIF, WebP ou BMP.',
  screenshotTooLarge: 'L’image dépasse la limite de 10 Mo. Veuillez choisir un fichier plus léger.',
  screenshotReadError: 'Échec de la lecture de l’image sélectionnée.',
  turnstileLabel: 'Vérification anti-spam',
  turnstileLoadFailed:
    'Échec du chargement du module de vérification. Vérifiez votre bloqueur de publicités et rechargez la page.',
  turnstileExpired: 'La vérification a expiré. Veuillez la refaire.',
  submit: 'Envoyer les commentaires',
  submitting: 'Envoi...',
  validationRequired: 'Veuillez saisir un objet et des détails.',
  validationTurnstile: 'Veuillez effectuer la vérification anti-spam.',
  errorRateLimit: 'Trop de tentatives. Veuillez patienter environ une minute avant de réessayer.',
  errorTooLarge:
    'Les données sont trop volumineuses. Essayez avec une capture d’écran plus petite.',
  errorBadRequest: 'Veuillez vérifier les informations saisies et réessayer.',
  errorGeneric: 'Échec de l’envoi. Veuillez réessayer plus tard.',
  errorNetwork: 'Une erreur réseau est survenue. Vérifiez votre connexion et réessayez.',
  successTitle: 'Commentaires reçus',
  successBody:
    'Merci pour votre rapport ou votre suggestion. Vos commentaires nous aident à améliorer MediaDeck.',
  sendAnother: 'Envoyer d’autres commentaires',
  backHome: 'Retour à l’accueil',
  privacyNote:
    'Votre message est transmis au développeur et utilisé uniquement pour améliorer MediaDeck.',
  privacyLink: 'Politique de confidentialité',
}

export default feedback
