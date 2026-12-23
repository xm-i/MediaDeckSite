import { shallowReactive } from 'vue'
import type { Locale } from '@/i18n/locales'

/** 1 つの版の更新内容 */
export interface ReleaseNote {
  /** 本文の実際の言語（その言語の訳がない版は en か ja になる） */
  lang: Locale
  html: string
}

/** 版のタグ名（`v1.2.0` など）ごとの更新内容 */
export type ReleaseNotes = Partial<Record<string, ReleaseNote>>

// scripts/fetch-releases.mjs がビルド前に更新する。版が増えるほど大きくなるため、言語ごとに分けて必要な分だけ読む
const loaders = import.meta.glob<ReleaseNotes>('./changelog/*.json', { import: 'default' })

const loadedNotes = shallowReactive<Partial<Record<Locale, ReleaseNotes>>>({})

/** 指定言語の更新内容を読み込む（更新履歴ページへの遷移前に呼ぶ） */
export async function ensureReleaseNotesLoaded(locale: Locale): Promise<void> {
  if (loadedNotes[locale]) return
  const key = `./changelog/${locale}.json`
  const loader = loaders[key]
  if (!loader) {
    throw new Error(`Missing changelog: ${key}`)
  }
  loadedNotes[locale] = await loader()
}

/** 読み込み済みの更新内容を返す（ページを離れる途中など、まだ読み込んでいない言語では空） */
export function getLoadedReleaseNotes(locale: Locale): ReleaseNotes {
  return loadedNotes[locale] ?? {}
}
