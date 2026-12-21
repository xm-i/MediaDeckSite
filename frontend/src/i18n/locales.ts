/**
 * 対応言語の定義と、言語プレフィックス付き URL の操作ヘルパー。
 * Node（vite.config.ts / plugins / scripts）からも読み込むため、DOM API には依存しない。
 */

export interface LocaleConfig<T extends string = string> {
  /** 内部コード・ディレクトリ名（MediaDeck 本体の Strings/ フォルダ名と一致） */
  readonly code: T
  /** URL パスに使う小文字スラッグ（例: /zh-hans/docs/tags） */
  readonly slug: string
  /** HTML lang 属性・hreflang 属性の値（BCP-47） */
  readonly bcp47: string
  /** Open Graph の og:locale 値 */
  readonly ogLocale: string
  /** 各言語自身の表記（言語切り替えメニュー用） */
  readonly nativeName: string
}

/**
 * 将来の 11 言語拡張を含む全言語のメタ定義。
 * 並び順と表記は MediaDeck 本体の README.md に揃える。
 */
export const ALL_LOCALE_CONFIGS = {
  en: {
    code: 'en',
    slug: 'en',
    bcp47: 'en',
    ogLocale: 'en_US',
    nativeName: 'English',
  },
  ja: {
    code: 'ja',
    slug: 'ja',
    bcp47: 'ja',
    ogLocale: 'ja_JP',
    nativeName: '日本語',
  },
  'zh-Hans': {
    code: 'zh-Hans',
    slug: 'zh-hans',
    bcp47: 'zh-Hans',
    ogLocale: 'zh_CN',
    nativeName: '简体中文',
  },
  'zh-Hant': {
    code: 'zh-Hant',
    slug: 'zh-hant',
    bcp47: 'zh-Hant',
    ogLocale: 'zh_TW',
    nativeName: '繁體中文',
  },
  ko: {
    code: 'ko',
    slug: 'ko',
    bcp47: 'ko',
    ogLocale: 'ko_KR',
    nativeName: '한국어',
  },
  de: {
    code: 'de',
    slug: 'de',
    bcp47: 'de',
    ogLocale: 'de_DE',
    nativeName: 'Deutsch',
  },
  es: {
    code: 'es',
    slug: 'es',
    bcp47: 'es',
    ogLocale: 'es_ES',
    nativeName: 'Español',
  },
  fr: {
    code: 'fr',
    slug: 'fr',
    bcp47: 'fr',
    ogLocale: 'fr_FR',
    nativeName: 'Français',
  },
  'pt-BR': {
    code: 'pt-BR',
    slug: 'pt-br',
    bcp47: 'pt-BR',
    ogLocale: 'pt_BR',
    nativeName: 'Português (Brasil)',
  },
  ru: {
    code: 'ru',
    slug: 'ru',
    bcp47: 'ru',
    ogLocale: 'ru_RU',
    nativeName: 'Русский',
  },
  it: {
    code: 'it',
    slug: 'it',
    bcp47: 'it',
    ogLocale: 'it_IT',
    nativeName: 'Italiano',
  },
} as const satisfies Record<string, LocaleConfig>

export type KnownLocale = keyof typeof ALL_LOCALE_CONFIGS

/** 現在公開している有効ロケール（MediaDeck 本体と同じ 11 言語） */
export const LOCALES = [
  'en',
  'ja',
  'zh-Hans',
  'zh-Hant',
  'ko',
  'de',
  'es',
  'fr',
  'pt-BR',
  'ru',
  'it',
] as const satisfies readonly KnownLocale[]

export type Locale = (typeof LOCALES)[number]

/** 既定言語（ブラウザ言語がどれにも当てはまらない場合や x-default に使用） */
export const DEFAULT_LOCALE: Locale = 'en'

/** 有効ロケールの一覧（表示順） */
export const LOCALE_LIST: readonly LocaleConfig<Locale>[] = LOCALES.map(
  (code) => ALL_LOCALE_CONFIGS[code],
)

/** 有効ロケールコードから設定を引くマップ */
export const LOCALE_CONFIGS: Record<Locale, LocaleConfig<Locale>> = ALL_LOCALE_CONFIGS

const SLUG_TO_LOCALE = new Map<string, Locale>(
  LOCALE_LIST.map((config) => [config.slug, config.code]),
)

export function isLocale(value: string | null | undefined): value is Locale {
  if (!value) return false
  return (LOCALES as readonly string[]).includes(value)
}

export function localeSlug(locale: Locale): string {
  return LOCALE_CONFIGS[locale].slug
}

export function localeFromSlug(slug: string): Locale | undefined {
  return SLUG_TO_LOCALE.get(slug.toLowerCase())
}

/** 論理パスを正規化する（先頭 `/` 付き・末尾 `/` なし、ルートは `/`） */
export function normalizeLogicalPath(path: string): string {
  const withLeading = path.startsWith('/') ? path : `/${path}`
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : '/'
}

/** スラッグ文字列を使って論理パスに言語プレフィックスを付ける（Vite プラグイン共用） */
export function formatLocalePath(slug: string, path: string): string {
  const match = /^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(path)
  const rawPathname = match?.[1] ?? '/'
  const query = match?.[2] ?? ''
  const hash = match?.[3] ?? ''
  const normalized = normalizeLogicalPath(rawPathname)
  const prefix = `/${slug}`
  const pathname = normalized === '/' ? prefix : `${prefix}${normalized}`
  return `${pathname}${query}${hash}`
}

/** 論理パス（例: `/docs/tags`, `/#features`）に言語プレフィックスを付ける */
export function localePath(locale: Locale, path: string): string {
  return formatLocalePath(localeSlug(locale), path)
}

/** URL パス先頭の言語プレフィックスを剥がし、言語と論理パスを返す */
export function stripLocalePrefix(fullPath: string): {
  locale: Locale | undefined
  path: string
} {
  const pathname = fullPath.split(/[?#]/, 1)[0] ?? '/'
  const match = /^\/([^/]+)(\/.*)?$/.exec(pathname)
  if (!match) {
    return { locale: undefined, path: normalizeLogicalPath(pathname) }
  }
  const maybeSlug = match[1]
  const matched = maybeSlug ? localeFromSlug(maybeSlug) : undefined
  if (!matched) {
    return { locale: undefined, path: normalizeLogicalPath(pathname) }
  }
  return { locale: matched, path: normalizeLogicalPath(match[2] ?? '/') }
}

/**
 * BCP-47 言語タグ（クエリ・localStorage・navigator.languages の値）を
 * 有効ロケールに一致させる。一致しなければ undefined を返す。
 */
export function matchLocaleTag(tag: string | null | undefined): Locale | undefined {
  if (!tag) return undefined
  const trimmed = tag.trim()
  if (!trimmed) return undefined
  const lower = trimmed.toLowerCase().replace(/_/g, '-')

  // 内部コードまたはスラッグとの完全一致
  for (const config of LOCALE_LIST) {
    if (config.code.toLowerCase() === lower || config.slug === lower) {
      return config.code
    }
  }

  // 中国語は地域・文字体系で簡体字／繁体字を判定する
  if (lower === 'zh' || lower.startsWith('zh-')) {
    const isTraditional =
      lower.includes('hant') ||
      lower.endsWith('-tw') ||
      lower.endsWith('-hk') ||
      lower.endsWith('-mo')
    const target = isTraditional ? 'zh-Hant' : 'zh-Hans'
    return isLocale(target) ? target : undefined
  }

  // 先頭の言語サブタグで一致（例: ja-JP -> ja, pt -> pt-BR）
  const primary = lower.split('-', 1)[0]
  if (!primary) return undefined
  for (const config of LOCALE_LIST) {
    const configPrimary = config.code.toLowerCase().split('-', 1)[0]
    if (configPrimary === primary) {
      return config.code
    }
  }

  return undefined
}
