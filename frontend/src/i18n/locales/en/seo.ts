import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | Media manager for Windows',
      description:
        'MediaDeck is a free, open-source media manager for Windows. Keep photos, videos, PDFs, and archives in one library and find anything in tens of thousands of files with tags and searches.',
    },
    '/download': {
      title: 'Download',
      description:
        'Download MediaDeck from Microsoft Store or as a portable zip. Free, for Windows 10 (1809) or later and Windows 11, x64 and ARM64.',
    },
    '/faq': {
      title: 'FAQ',
      description:
        'Frequently asked questions about MediaDeck: price, Store vs. portable, where the library is stored, backups, and supported files.',
    },
    '/changelog': {
      title: 'Changelog',
      description: 'What was added and changed in each version of MediaDeck.',
    },
    '/feedback': {
      title: 'Feedback',
      description: 'Send bug reports, feature requests, and questions to the MediaDeck developer.',
    },
  },
  notFound: {
    title: 'Page not found',
    description:
      'MediaDeck is a free, open-source media manager for Windows. Keep photos, videos, PDFs, and archives in one library and find anything in tens of thousands of files with tags and searches.',
  },
  docsTitleSuffix: 'Documentation',
}

export default seo
