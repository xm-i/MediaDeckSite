import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | Gestionnaire de médias pour Windows',
      description:
        'MediaDeck est un gestionnaire de médias gratuit et open source pour Windows. Regroupez photos, vidéos, PDF et archives dans une seule bibliothèque et retrouvez tout parmi des dizaines de milliers de fichiers grâce aux étiquettes et à la recherche.',
    },
    '/download': {
      title: 'Télécharger',
      description:
        'Téléchargez MediaDeck sur le Microsoft Store ou en version portable (zip). Gratuit, pour Windows 10 (1809) ou ultérieur et Windows 11, x64 et ARM64.',
    },
    '/faq': {
      title: 'Questions fréquentes',
      description:
        'Questions fréquentes sur MediaDeck : gratuité, version Store ou portable, emplacement et sauvegarde de la bibliothèque, formats pris en charge.',
    },
    '/changelog': {
      title: 'Notes de publication',
      description: 'Nouveautés et modifications apportées à chaque version de MediaDeck.',
    },
    '/feedback': {
      title: 'Commentaires',
      description:
        'Envoyez des rapports de bogues, des demandes de fonctionnalités ou des questions au développeur de MediaDeck.',
    },
  },
  notFound: {
    title: 'Page introuvable',
    description:
      'MediaDeck est un gestionnaire de médias gratuit et open source pour Windows. Regroupez photos, vidéos, PDF et archives dans une seule bibliothèque et retrouvez tout parmi des dizaines de milliers de fichiers grâce aux étiquettes et à la recherche.',
  },
  docsTitleSuffix: 'Documentation',
}

export default seo
