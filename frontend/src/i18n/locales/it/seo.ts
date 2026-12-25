import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | Gestore multimediale per Windows',
      description:
        'MediaDeck è un gestore multimediale gratuito e open source per Windows. Riunisci foto, video, PDF e archivi compressi in una raccolta e trova subito ciò che cerchi tra decine di migliaia di file con tag e condizioni di ricerca.',
    },
    '/download': {
      title: 'Download',
      description:
        'Scarica MediaDeck da Microsoft Store o in versione portabile (zip). Gratuito, per Windows 10 (1809) o successivo e Windows 11, x64 e ARM64.',
    },
    '/faq': {
      title: 'Domande frequenti',
      description:
        'Domande frequenti su MediaDeck: costi, versione Store vs portabile, posizione e backup della raccolta, formati supportati e altro.',
    },
    '/changelog': {
      title: 'Note sulla versione',
      description: 'Novità e modifiche introdotte in ogni versione di MediaDeck.',
    },
    '/feedback': {
      title: 'Feedback',
      description:
        'Invia segnalazioni di bug, richieste di funzionalità e domande allo sviluppatore di MediaDeck.',
    },
  },
  notFound: {
    title: 'Pagina non trovata',
    description:
      'MediaDeck è un gestore multimediale gratuito e open source per Windows. Riunisci foto, video, PDF e archivi compressi in una raccolta e trova subito ciò che cerchi tra decine di migliaia di file con tag e condizioni di ricerca.',
  },
  docsTitleSuffix: 'Documentazione',
}

export default seo
