import {
  DEFAULT_LOCALE,
  LOCALE_CONFIGS,
  LOCALE_LIST,
  localePath,
  normalizeLogicalPath,
  type Locale,
} from '@/i18n/locales'
import type { SiteMessages } from '@/i18n/types'
import type { DocSlug } from '@/docs/pages'

export const SITE_URL = 'https://mediadeck.xm-i.net'
export const SITE_NAME = 'MediaDeck'
export const OG_IMAGE_PATH = '/og.png'

export interface AlternateLink {
  readonly hreflang: string
  readonly href: string
}

export interface ResolvedPageSeo {
  readonly title: string
  readonly description: string
  readonly canonical: string
  readonly alternates: readonly AlternateLink[]
  readonly ogLocale: string
  readonly ogAlternateLocales: readonly string[]
  readonly noindex: boolean
}

export interface RouteSeoInput {
  readonly locale: Locale
  readonly logicalPath: string
  readonly docSlug?: DocSlug
  readonly isPrivacy?: boolean
  readonly isRedirectEntry?: boolean
  readonly isNotFound?: boolean
}

function isStaticSeoKey(path: string): path is keyof SiteMessages['seo']['pages'] {
  return (
    path === '/' ||
    path === '/download' ||
    path === '/faq' ||
    path === '/changelog' ||
    path === '/feedback'
  )
}

/** ロード済み辞書とルート情報から `<title>`・description・canonical・hreflang・OGP を計算する */
export function resolvePageSeo(messages: SiteMessages, input: RouteSeoInput): ResolvedPageSeo {
  const { locale, isRedirectEntry, isNotFound, docSlug, isPrivacy } = input
  const logical = normalizeLogicalPath(input.logicalPath)
  const currentConfig = LOCALE_CONFIGS[locale]
  const ogAlternateLocales = LOCALE_LIST.filter((c) => c.code !== locale).map((c) => c.ogLocale)

  if (isNotFound) {
    return {
      title: `${messages.seo.notFound.title} | ${SITE_NAME}`,
      description: messages.seo.notFound.description,
      canonical: '',
      alternates: [],
      ogLocale: currentConfig.ogLocale,
      ogAlternateLocales,
      noindex: true,
    }
  }

  let rawTitle = messages.seo.pages['/'].title
  let description = messages.seo.pages['/'].description

  if (docSlug) {
    const docMeta = messages.contentMeta.docs[docSlug]
    rawTitle = `${docMeta.title} - ${messages.seo.docsTitleSuffix}`
    description = docMeta.description
  } else if (isPrivacy) {
    rawTitle = messages.contentMeta.privacy.title
    description = messages.contentMeta.privacy.description
  } else if (isStaticSeoKey(logical)) {
    rawTitle = messages.seo.pages[logical].title
    description = messages.seo.pages[logical].description
  }

  const title = logical === '/' ? rawTitle : `${rawTitle} | ${SITE_NAME}`

  if (isRedirectEntry) {
    return {
      title,
      description,
      canonical: '',
      alternates: [],
      ogLocale: currentConfig.ogLocale,
      ogAlternateLocales,
      noindex: true,
    }
  }

  const canonical = `${SITE_URL}${localePath(locale, logical)}`
  const alternates: AlternateLink[] = [
    ...LOCALE_LIST.map((config) => ({
      hreflang: config.bcp47,
      href: `${SITE_URL}${localePath(config.code, logical)}`,
    })),
    {
      hreflang: 'x-default',
      href: `${SITE_URL}${localePath(DEFAULT_LOCALE, logical)}`,
    },
  ]

  return {
    title,
    description,
    canonical,
    alternates,
    ogLocale: currentConfig.ogLocale,
    ogAlternateLocales,
    noindex: false,
  }
}
