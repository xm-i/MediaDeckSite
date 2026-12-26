import type { FaqMessages } from '../../types'

const faq: FaqMessages = {
  title: 'Questions fréquentes',
  lead: 'Réponses aux questions courantes avant et après l’installation de MediaDeck.',
  more: 'Si votre question n’apparaît pas ici, posez-la via la page Commentaires ou sur GitHub Issues.',
  downloadLink: 'Télécharger',
  feedbackLink: 'Commentaires',
  groups: [
    {
      title: 'Installation',
      items: [
        {
          id: 'free',
          q: 'Est-ce vraiment gratuit ? Y a-t-il des publicités ?',
          a: [
            'Oui, c’est gratuit, sans publicité ni offre payante. Le code source est publié sous licence GNU GPL v3.0.',
          ],
        },
        {
          id: 'store-or-zip',
          q: 'Quelle est la différence entre la version Microsoft Store et la version portable (zip) ?',
          a: [
            'Les fonctionnalités sont identiques. La version Store s’installe depuis le Microsoft Store, tandis que la version portable ne nécessite aucune installation : extrayez simplement le zip. Les deux se mettent à jour depuis l’application. En cas de doute, choisissez la version Store.',
          ],
        },
        {
          id: 'smartscreen',
          q: 'La version portable affiche « Windows a protégé votre ordinateur »',
          a: [
            'La version portable n’est pas signée numériquement ; SmartScreen peut donc afficher un avertissement au premier lancement. Cliquez sur « Informations complémentaires », puis sur « Exécuter quand même ». Si vous préférez éviter cet avertissement, utilisez la version Microsoft Store.',
          ],
        },
        {
          id: 'requirements',
          q: 'Quelle est la configuration requise ?',
          a: ['Windows 10 version 1809 ou ultérieure, ou Windows 11 (x64 ou ARM64).'],
        },
      ],
    },
    {
      title: 'Fichiers et bibliothèque',
      items: [
        {
          id: 'files-stay',
          q: 'Mes fichiers sont-ils déplacés, copiés ou envoyés en ligne ?',
          a: [
            'Non. MediaDeck lit uniquement les fichiers présents dans les dossiers que vous ajoutez. La bibliothèque (base de données et miniatures) reste sur votre PC et n’est jamais transmise à l’extérieur.',
            'Vos fichiers ne sont modifiés que lorsque vous les renommez, les déplacez ou les envoyez vers la Corbeille depuis l’application.',
          ],
        },
        {
          id: 'library-location',
          q: 'Où la bibliothèque est-elle enregistrée ?',
          a: [
            'Vous pouvez l’ouvrir avec « Ouvrir le dossier des données » dans Paramètres > Environnement > Données. Par défaut, la version portable l’enregistre dans %AppData%\\MediaDeck et la version Microsoft Store dans son dossier de données d’application Store. Avec la version portable, lancez MediaDeck avec l’option --base pour placer les paramètres, la base de données et les miniatures dans le dossier de votre choix (ex. : MediaDeck.exe --base C:\\MediaDeckData).',
          ],
        },
        {
          id: 'backup',
          q: 'Comment sauvegarder la bibliothèque ?',
          a: [
            'Pour sauvegarder ou restaurer uniquement la base de données (étiquettes, classements, albums, etc.), utilisez « Menu » → « Maintenance » pendant que MediaDeck est ouvert.',
            'Pour une sauvegarde complète incluant les paramètres et les miniatures, fermez MediaDeck et copiez l’intégralité du dossier de la bibliothèque. L’application sauvegarde aussi automatiquement la base de données avant une mise à jour modifiant sa structure et avant une restauration.',
          ],
        },
        {
          id: 'delete',
          q: 'Quelle est la différence entre « Retirer de la bibliothèque » et « Déplacer vers la Corbeille » ?',
          a: [
            '« Retirer de la bibliothèque » (touche Suppr) retire uniquement le fichier de la bibliothèque tout en conservant le fichier sur le disque. « Déplacer vers la Corbeille » envoie le fichier dans la Corbeille Windows. Dans les deux cas, les étiquettes, le classement et les autres informations enregistrés dans MediaDeck sont perdus.',
          ],
        },
        {
          id: 'moved-outside',
          q: 'Que se passe-t-il si je déplace ou renomme des fichiers dans l’Explorateur de fichiers ?',
          a: [
            'MediaDeck détecte les changements et affiche une notification dans la barre de titre. Dans la fenêtre de confirmation, vous choisissez les modifications à appliquer à la bibliothèque. Les renommages et déplacements effectués dans l’application sont appliqués immédiatement et conservent les étiquettes et le classement.',
          ],
        },
      ],
    },
    {
      title: 'Affichage et formats pris en charge',
      items: [
        {
          id: 'archives',
          q: 'Les fichiers 7z et RAR n’apparaissent pas',
          a: [
            'Les extensions 7z et RAR ne sont incluses par défaut que lors d’une nouvelle installation. Si vous utilisiez une version antérieure, ajoutez .7z et .rar sous « Extensions cibles » dans les Paramètres.',
          ],
        },
        {
          id: 'unreadable',
          q: 'Certaines archives n’ont pas de miniature',
          a: [
            'Les archives illisibles sont tout de même ajoutées à la bibliothèque sans miniature, accompagnées d’une notification. Vérifiez que les fichiers ne sont pas endommagés. Après une mise à jour améliorant la prise en charge, lancez « Régénération des miniatures » en cochant « Inclure les fichiers en erreur de lecture ».',
          ],
        },
        {
          id: 'language',
          q: 'Comment changer la langue d’affichage ?',
          a: [
            'Choisissez-la sous « Langue d’affichage / Display language » dans les Paramètres, puis redémarrez l’application. Le libellé anglais est conservé dans toutes les langues pour que vous puissiez retrouver facilement ce paramètre.',
          ],
        },
        {
          id: 'phone',
          q: 'Puis-je consulter ma bibliothèque depuis un téléphone ?',
          a: [
            'Démarrez « Visionneuse web » depuis le menu et scannez le code QR. Les smartphones et tablettes du même réseau peuvent alors parcourir votre bibliothèque dans leur navigateur. N’utilisez cette fonction que sur un réseau de confiance, comme celui de votre domicile.',
          ],
        },
      ],
    },
    {
      title: 'Assistance',
      items: [
        {
          id: 'report',
          q: 'J’ai trouvé un bogue. Que faire ?',
          a: [
            'Envoyez un rapport depuis Menu → Aide → Envoyer des commentaires dans l’application : vous pourrez y joindre la version et le système d’exploitation pour accélérer le diagnostic. Si l’application ne démarre pas, utilisez la page Commentaires de ce site ou GitHub Issues.',
          ],
        },
      ],
    },
  ],
}

export default faq
