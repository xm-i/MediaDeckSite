import { computed, ref, shallowReactive } from 'vue'
import { useRoute } from 'vue-router'
import {
  ALL_LOCALE_CONFIGS,
  DEFAULT_LOCALE,
  LOCALE_CONFIGS,
  LOCALE_LIST,
  LOCALES,
  isLocale,
  localeFromSlug,
  localePath,
  localeSlug,
  matchLocaleTag,
  normalizeLogicalPath,
  stripLocalePrefix,
  type KnownLocale,
  type Locale,
  type LocaleConfig,
} from './locales'
import type { SiteMessages } from './types'

export {
  ALL_LOCALE_CONFIGS,
  DEFAULT_LOCALE,
  LOCALE_CONFIGS,
  LOCALE_LIST,
  LOCALES,
  isLocale,
  localeFromSlug,
  localePath,
  localeSlug,
  matchLocaleTag,
  normalizeLogicalPath,
  stripLocalePrefix,
  type KnownLocale,
  type Locale,
  type LocaleConfig,
}

const STORAGE_KEY = 'mediadeck-site-locale'

const localeLoaders: Record<Locale, () => Promise<SiteMessages>> = {
  en: () => import('./locales/en').then((m) => m.default),
  ja: () => import('./locales/ja').then((m) => m.default),
  'zh-Hans': () => import('./locales/zh-Hans').then((m) => m.default),
  'zh-Hant': () => import('./locales/zh-Hant').then((m) => m.default),
  ko: () => import('./locales/ko').then((m) => m.default),
  de: () => import('./locales/de').then((m) => m.default),
  es: () => import('./locales/es').then((m) => m.default),
  fr: () => import('./locales/fr').then((m) => m.default),
  'pt-BR': () => import('./locales/pt-BR').then((m) => m.default),
  ru: () => import('./locales/ru').then((m) => m.default),
  it: () => import('./locales/it').then((m) => m.default),
}

const loadedMessages = shallowReactive<Partial<Record<Locale, SiteMessages>>>({})
const inflightLoads = new Map<Locale, Promise<SiteMessages>>()
const notFoundFallbackLocale = ref<Locale | undefined>(undefined)

/** プレフィックスなし 404 ページでクライアント検出した言語をヘッダー・フッター等へ共有する */
export function setNotFoundFallbackLocale(locale: Locale | undefined): void {
  notFoundFallbackLocale.value = locale
}

/** 指定ロケールの辞書を動的インポートしてキャッシュする */
export async function ensureLocaleLoaded(locale: Locale): Promise<SiteMessages> {
  const cached = loadedMessages[locale]
  if (cached) return cached

  const inflight = inflightLoads.get(locale)
  if (inflight) return inflight

  const promise = localeLoaders[locale]()
    .then((mod) => {
      loadedMessages[locale] = mod
      return mod
    })
    .finally(() => {
      inflightLoads.delete(locale)
    })

  inflightLoads.set(locale, promise)
  return promise
}

/** ロード済みの辞書を返す（ルート遷移ガードで事前にロード済みであることを前提とする） */
export function getLoadedMessages(locale: Locale): SiteMessages {
  const found = loadedMessages[locale] ?? loadedMessages[DEFAULT_LOCALE]
  if (!found) {
    throw new Error(`Locale messages not loaded yet: ${locale}`)
  }
  return found
}

/**
 * URL クエリ（`?lang=`）・保存した選択・ブラウザ言語から優先言語を決める。
 * 入口ページ（`/` や旧 URL）でのリダイレクトと 404 ページで使用する。
 */
export function resolvePreferredLocale(search = ''): Locale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE
  }

  try {
    const query = search || window.location.search
    const paramLang = new URLSearchParams(query).get('lang')
    const fromParam = matchLocaleTag(paramLang)
    if (fromParam) return fromParam
  } catch {
    // Ignore malformed query string errors
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const fromStorage = matchLocaleTag(stored)
    if (fromStorage) return fromStorage
  } catch {
    // Ignore storage access errors (e.g., private browsing)
  }

  const candidates = window.navigator.languages?.length
    ? window.navigator.languages
    : [window.navigator.language]
  for (const candidate of candidates) {
    const matched = matchLocaleTag(candidate)
    if (matched) return matched
  }

  return DEFAULT_LOCALE
}

/** 利用者が明示的に選んだ言語をブラウザに保存する */
export function saveLocale(locale: Locale): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Ignore storage access errors
  }
}

/** 現在のルート（URL プレフィックス）を唯一の正とするロケール Composable */
export function useLocale() {
  const route = useRoute()

  const locale = computed<Locale>(() => {
    const metaLocale = route.meta.locale
    if (typeof metaLocale === 'string' && isLocale(metaLocale)) {
      return metaLocale
    }
    const stripped = stripLocalePrefix(route.path).locale
    if (stripped) {
      return stripped
    }
    if (route.meta.isNotFound === true) {
      return notFoundFallbackLocale.value ?? DEFAULT_LOCALE
    }
    return DEFAULT_LOCALE
  })

  const localeConfig = computed<LocaleConfig<Locale>>(() => LOCALE_CONFIGS[locale.value])
  const messages = computed<SiteMessages>(() => getLoadedMessages(locale.value))

  const toLocalePath = (path: string, targetLocale: Locale = locale.value): string =>
    localePath(targetLocale, path)

  const switchLocalePath = (targetLocale: Locale): string => {
    if (route.meta.isNotFound) {
      return localePath(targetLocale, '/')
    }
    const logical =
      typeof route.meta.logicalPath === 'string'
        ? route.meta.logicalPath
        : stripLocalePrefix(route.path).path
    return localePath(targetLocale, `${logical}${route.hash}`)
  }

  return {
    locale,
    localeConfig,
    messages,
    toLocalePath,
    switchLocalePath,
    saveLocale,
  }
}
