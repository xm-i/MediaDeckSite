import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle:
    'Retrouvez n’importe quelle photo ou vidéo parmi des dizaines de milliers de fichiers.',
  heroLead:
    'MediaDeck est un gestionnaire de médias gratuit pour Windows. Ajoutez simplement les dossiers où se trouvent déjà vos photos, vidéos, PDF et archives : ils forment une bibliothèque consultable par recherche, étiquettes et carte, sans rien déplacer ni copier.',
  heroMeta: 'Windows 10 (1809) ou ultérieur · Gratuit · Open source (GNU GPL v3.0) · 11 langues',
  heroPreviewThemeLabel: 'Thème de l’aperçu',
  heroThemeLight: 'Clair',
  heroThemeDark: 'Sombre',
  download: 'Télécharger',
  readDocs: 'Lire la documentation',
  heroShotAlt:
    'Fenêtre principale de MediaDeck : la liste des dossiers à gauche, les miniatures de photos au centre, ainsi que les détails et étiquettes du fichier sélectionné à droite.',
  featuresTitle: 'Fonctionnalités principales',
  featuresLead:
    'Vous pouvez parcourir, rechercher et étiqueter vos fichiers pendant leur chargement : même une bibliothèque de dizaines de milliers d’éléments reste fluide. Vos fichiers restent dans vos dossiers et la bibliothèque (base de données et miniatures) demeure sur votre PC.',
  showcases: {
    search: {
      title: 'Recherchez selon vos besoins',
      lead: 'Assemblez des étiquettes, des dossiers, des albums et des mots clés dans la barre de recherche.',
      points: [
        'Les conditions d’une même ligne sont combinées par AND ; ajoutez une ligne avec « + OR » pour OR',
        'Excluez un critère d’un clic droit sur un élément ou en saisissant -mot',
        'Comparez la résolution, le classement, la taille du fichier, la date de prise de vue, la durée, etc. avec prop.',
        'Enregistrez une recherche fréquente en album intelligent : il affiche les derniers résultats à chaque ouverture',
        'Enregistrez vos tris et filtres en préréglages pour en changer en un clic',
      ],
      docsLabel: 'Comment fonctionne la recherche',
      shotAlts: [
        'Deux lignes dans la barre de recherche (l’étiquette waterfalls et le mot japan), avec en dessous la liste des photos correspondant à l’un ou l’autre critère.',
      ],
    },
    tags: {
      title: 'Des étiquettes qui comprennent les variantes',
      lead: 'Attribuez une prononciation et des alias à une étiquette : « Mt. Fuji », « Fujisan » et « 富士山 » permettent tous de la retrouver.',
      points: [
        'Classez vos étiquettes par catégorie et imbriquez-les (Animal > Chat). Rechercher le parent trouve aussi les fichiers portant ses étiquettes enfants',
        'Ajoutez des étiquettes à plusieurs fichiers à la fois, avec suggestions pendant la saisie',
        'Ajoutez un classement et une description pour vos recherches, et triez par classement',
      ],
      docsLabel: 'Comment fonctionnent les étiquettes',
      shotAlts: [
        'Édition de l’étiquette Mt. Fuji dans la gestion des étiquettes, avec une étiquette parente et deux alias dotés d’une prononciation.',
      ],
    },
    map: {
      title: 'Voyez où vos photos ont été prises',
      lead: 'Les données de localisation sont lues dans vos photos et affichées sur une carte.',
      points: [
        'Les photos proches sont regroupées et se séparent lorsque vous zoomez',
        '« Afficher les éléments de cette zone » n’affiche que les photos de la zone visible',
        'Pour les photos sans localisation, faites un clic droit sur la carte pour définir un emplacement. Il est enregistré uniquement dans la bibliothèque ; vos fichiers ne sont pas modifiés',
      ],
      docsLabel: 'Comment fonctionne la carte',
      shotAlts: [
        'Épingles de photos sur la carte avec le nombre d’éléments par lieu, et le bouton List items in this area en haut à droite.',
      ],
    },
    views: {
      title: 'Gardez une vue d’ensemble sur une grande bibliothèque',
      lead: 'Regroupez vos médias par date, dossier, résolution, taille, classement, etc., et accédez à n’importe quel groupe depuis la liste à droite.',
      points: [
        'Basculez à tout moment entre les vues Grille, Liste, Visionneuse et Carte',
        'Onglets et fenêtres multiples, comme dans un navigateur. Chaque onglet conserve sa recherche, son tri et sa disposition',
        'Zoom dans la visionneuse, F11 pour le plein écran, F5 pour le diaporama',
      ],
      docsLabel: 'Fenêtre principale et opérations de base',
      shotAlts: ['Miniatures regroupées par classement, avec la liste des groupes à droite.'],
    },
    'web-viewer': {
      title: 'Consultez votre bibliothèque depuis votre téléphone',
      lead: 'Démarrez la Visionneuse web et scannez le code QR pour ouvrir votre bibliothèque dans le navigateur d’un smartphone ou d’une tablette. Aucune application à installer.',
      points: [
        'Affichez photos et vidéos, et lisez archives et PDF page par page',
        'Les formats incompatibles avec les navigateurs (HEIC, RAW, MKV, WMV, etc.) sont convertis à la volée',
        'Seuls les appareils du même réseau local peuvent se connecter. Code PIN et HTTPS disponibles',
      ],
      docsLabel: 'Comment utiliser la Visionneuse web',
      shotAlts: ['La Visionneuse web de MediaDeck affichée dans le navigateur d’un smartphone.'],
    },
    tidy: {
      title: 'Gardez une bibliothèque bien ordonnée',
      lead: 'Repérez les fichiers identiques même sous des noms différents, et suivez les déplacements ou suppressions effectués dans l’Explorateur de fichiers.',
      points: [
        'La Détection des doublons regroupe les fichiers identiques afin de déplacer les copies superflues vers la Corbeille',
        'Les déplacements, renommages et suppressions effectués hors de l’application sont détectés ; vous choisissez quoi appliquer',
        'Les Statistiques comptabilisent les fichiers sans étiquette ni classement ; cliquez sur une ligne pour les afficher',
      ],
      docsLabel: 'Comment utiliser les outils',
      shotAlts: [
        'La fenêtre Détection des doublons affichant des groupes de fichiers identiques.',
        'La liste des fichiers ajoutés, déplacés ou supprimés en dehors de MediaDeck.',
      ],
    },
  },
  featureTabs: {
    search: 'Recherche',
    tags: 'Étiquettes',
    map: 'Carte',
    views: 'Vues',
  },
  moreTitle: 'Autres fonctionnalités',
  moreLead: 'Des détails pratiques qui facilitent la gestion au quotidien.',
  more: [
    {
      title: 'Ouvrir depuis la miniature',
      body: 'Lisez une vidéo à partir de l’image de sa miniature ou ouvrez un PDF ou une archive à sa page. Les programmes externes peuvent aussi recevoir la position.',
    },
    {
      title: 'Contrôles vidéo',
      body: 'Vitesse de lecture, sauts de 10 secondes, répétition A-B, pistes audio et sous-titres, et enregistrement d’image fixe.',
    },
    {
      title: 'Lire les archives',
      body: 'Feuilletez les images contenues dans les fichiers ZIP, 7z et RAR avec PageUp / PageDown, sans les extraire.',
    },
    {
      title: 'Opérations sur les fichiers',
      body: 'Renommez avec F2, déplacez vers un dossier ajouté ou envoyez vers la Corbeille. Classements et étiquettes sont conservés lors d’un renommage ou d’un déplacement vers un dossier ajouté.',
    },
    {
      title: 'Vers d’autres applications',
      body: 'Faites glisser des fichiers vers l’Explorateur de fichiers ou d’autres logiciels pour les copier, ou copiez l’image elle-même ou son chemin.',
    },
    {
      title: 'Glisser-déposer pour ajouter',
      body: 'Déposez des fichiers ou des dossiers dans la fenêtre pour ajouter le dossier correspondant à la bibliothèque et l’analyser.',
    },
    {
      title: 'Choisir les miniatures',
      body: 'Utilisez n’importe quelle image d’une vidéo ou page d’un PDF comme miniature, ou régénérez-les par lot.',
    },
    {
      title: 'Raccourcis clavier',
      body: 'Ctrl+F pour rechercher, Ctrl+T pour un nouvel onglet, Alt+← pour revenir à la recherche précédente, et bien plus.',
    },
    {
      title: 'Mises à jour intégrées',
      body: 'Les versions Microsoft Store et portable se mettent directement à jour depuis l’application lorsqu’une nouvelle version est disponible.',
    },
  ],
  appearanceTitle: 'Parfaitement intégré à Windows',
  appearanceLead:
    'Avec son design Fluent, le thème clair ou sombre suit vos paramètres Windows. Choisissez parmi 5 couleurs d’accentuation et 11 langues d’interface.',
  appearanceShotAlt: 'Fenêtres de MediaDeck affichées en thème clair et en thème sombre.',
  mediaTitle: 'Fichiers pris en charge',
  mediaLead: 'Photos, vidéos, PDF et archives regroupés dans la même bibliothèque.',
  mediaHead: { kind: 'Type', formats: 'Formats', note: 'Remarques' },
  media: [
    {
      kind: 'Images',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm, etc.',
      note: 'Date de prise de vue, appareil photo, localisation, etc. sont lus automatiquement',
    },
    {
      kind: 'Vidéos',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV et autres formats lisibles par FFmpeg',
      note: 'Choisissez n’importe quelle image comme miniature',
    },
    { kind: 'PDF', formats: 'PDF', note: 'Aperçu des pages et miniatures' },
    {
      kind: 'Archives',
      formats: 'ZIP, 7z, RAR',
      note: 'Une image interne sert de miniature et les pages se tournent sans extraction',
    },
  ],
  mediaNote:
    'WebP, PSD, les fichiers RAW d’appareil photo (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z et RAR sont inclus par défaut lors d’une nouvelle installation. Si vous avez mis à jour depuis une version antérieure ou souhaitez analyser d’autres formats, ajoutez leurs extensions sous « Extensions cibles » dans les Paramètres.',
  specsTitle: 'Configuration requise',
  specsLead: 'L’installation et l’utilisation sont détaillées dans la documentation.',
  specs: [
    { label: 'Système', value: 'Windows 10 (1809) ou ultérieur / Windows 11 (x64, ARM64)' },
    { label: 'Téléchargement', value: 'Microsoft Store ou version portable (zip)' },
    {
      label: 'Langues',
      value:
        'Japonais, anglais, chinois simplifié, chinois traditionnel, coréen, allemand, espagnol, français, portugais du Brésil, russe et italien',
    },
    { label: 'Licence', value: 'Gratuit et open source (GNU GPL v3.0)' },
  ],
  creditTemplate:
    'Les photos et vidéos d’exemple visibles dans les captures d’écran proviennent de {commons} (CC BY, CC BY-SA, CC0 ou domaine public). Les auteurs et licences figurent dans la {credits}.',
  creditLink: 'liste des crédits',
}

export default home
