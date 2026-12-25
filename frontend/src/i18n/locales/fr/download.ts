import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Télécharger',
  lead: 'MediaDeck est gratuit. Il est proposé via le Microsoft Store et en version portable (zip), avec des fonctionnalités identiques.',
  latest: (version, date) => `Dernière version ${version} (publiée le ${date})`,
  changelog: 'Notes de publication',
  storeTitle: 'Microsoft Store',
  storeRecommended: 'Recommandé',
  storeButton: 'Obtenir sur le Microsoft Store',
  storePoints: [
    'Installez l’application depuis le Store et utilisez-la immédiatement',
    'Mises à jour via le Store ou depuis la notification de l’application',
    'Désinstallation depuis Paramètres Windows > Applications',
  ],
  portableTitle: 'Version portable (zip)',
  portableX64: 'Télécharger pour x64',
  portableArm64: 'Télécharger pour ARM64',
  archHint:
    'La plupart des PC utilisent la version x64. Choisissez ARM64 pour les PC équipés d’un processeur ARM, comme Snapdragon.',
  portablePoints: [
    'Aucune installation requise. Extrayez l’archive zip et lancez MediaDeck.exe',
    'Lorsqu’une nouvelle version sort, l’application vous avertit et se met à jour',
    'Lancez avec l’option --base pour choisir l’emplacement de la bibliothèque (paramètres, base de données, miniatures)',
  ],
  smartScreenTitle: 'Si « Windows a protégé votre ordinateur » s’affiche',
  smartScreenBody:
    'La version portable n’étant pas signée numériquement, Microsoft Defender SmartScreen peut afficher un avertissement au premier lancement.',
  smartScreenSteps: [
    'Cliquez sur « Informations complémentaires »',
    'Cliquez sur « Exécuter quand même »',
  ],
  requirementsTitle: 'Configuration requise',
  requirements: [
    { label: 'Système', value: 'Windows 10 version 1809 ou ultérieure / Windows 11' },
    { label: 'Processeur', value: 'x64 ou ARM64' },
    { label: 'Langues', value: '11 langues (au choix dans l’application ou selon le système)' },
    { label: 'Prix', value: 'Gratuit (open source sous GNU GPL v3.0)' },
  ],
  sourceTitle: 'Code source',
  sourceBody:
    'Le code source est hébergé sur GitHub. Celui de chaque version est accessible via son étiquette de version.',
  sourceLink: 'Dépôt GitHub',
  olderLink: 'Anciennes versions',
}

export default download
