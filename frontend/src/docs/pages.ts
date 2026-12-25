import type { Component } from 'vue'
import type { Locale } from '@/i18n/locales'

export type DocGroup = 'start' | 'organize' | 'find' | 'view' | 'tools' | 'advanced'

export interface DocPageDef {
  /** `/<lang>/docs/<slug>` */
  readonly slug: DocSlug
  readonly group: DocGroup
}

/**
 * ドキュメントのページ構造定義。
 * タイトルと説明は各 Markdown ファイル（`src/content/docs/<locale>/<slug>.md`）の frontmatter から取得する。
 * ルーター・目次・メタ情報・sitemap はすべてこの一覧から作るので、ページの追加・削除・並べ替えはここを変更する。
 */
export const docPages = [
  { slug: 'getting-started', group: 'start' },
  { slug: 'basic-operations', group: 'start' },
  { slug: 'repository', group: 'organize' },
  { slug: 'tags', group: 'organize' },
  { slug: 'metadata', group: 'organize' },
  { slug: 'search-filter', group: 'find' },
  { slug: 'sort-filter-group', group: 'find' },
  { slug: 'map', group: 'find' },
  { slug: 'viewer', group: 'view' },
  { slug: 'web-viewer', group: 'view' },
  { slug: 'tools', group: 'tools' },
  { slug: 'settings', group: 'tools' },
  { slug: 'shortcuts', group: 'tools' },
  { slug: 'database', group: 'advanced' },
] as const

export type DocSlug = (typeof docPages)[number]['slug']

export const docLogicalPath = (slug: DocSlug): string => `/docs/${slug}`

const docModules = import.meta.glob<Component>('../content/docs/*/*.md', {
  import: 'default',
})

/** 指定言語・スラッグのドキュメント Markdown コンポーネントを返すローダー */
export function loadDocComponent(locale: Locale, slug: DocSlug): () => Promise<Component> {
  const key = `../content/docs/${locale}/${slug}.md`
  const loader = docModules[key]
  if (!loader) {
    throw new Error(`Missing doc markdown: ${key}`)
  }
  return loader
}
