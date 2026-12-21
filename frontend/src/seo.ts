import type { Locale } from '@/i18n'
import { docPages, docPath } from '@/docs/pages'

export const SITE_URL = 'https://mediadeck.xm-i.net'
export const SITE_NAME = 'MediaDeck'
export const OG_IMAGE_PATH = '/og.png'

export interface PageMeta {
  title: Record<Locale, string>
  description: Record<Locale, string>
  /** 検索エンジンに載せない（404 など）。noindex のページは sitemap にも出さない */
  noindex?: boolean
}

const homeMeta: PageMeta = {
  title: {
    ja: 'MediaDeck | Windows 用のメディア管理アプリ',
    en: 'MediaDeck | Media manager for Windows',
  },
  description: {
    ja: 'MediaDeck は Windows 用の無料・オープンソースのメディア管理アプリです。写真・動画・PDF・アーカイブをひとつのライブラリで扱い、タグと条件検索で数万件からすぐに探せます。',
    en: 'MediaDeck is a free, open-source media manager for Windows. Keep photos, videos, PDFs, and archives in one library and find anything in tens of thousands of files with tags and searches.',
  },
}

/** 静的ページのメタ情報（ドキュメントは docs/pages.ts から作る） */
export const staticPages: Record<string, PageMeta> = {
  '/': homeMeta,
  '/download': {
    title: { ja: 'ダウンロード', en: 'Download' },
    description: {
      ja: 'MediaDeck を Microsoft Store またはポータブル版（zip）でダウンロード。Windows 10 (1809) 以降 / Windows 11、x64・ARM64 対応、無料。',
      en: 'Download MediaDeck from Microsoft Store or as a portable zip. Free, for Windows 10 (1809) or later and Windows 11, x64 and ARM64.',
    },
  },
  '/faq': {
    title: { ja: 'よくある質問', en: 'FAQ' },
    description: {
      ja: 'MediaDeck のよくある質問。料金、Store 版とポータブル版の違い、ライブラリの保存場所とバックアップ、対応形式など。',
      en: 'Frequently asked questions about MediaDeck: price, Store vs. portable, where the library is stored, backups, and supported files.',
    },
  },
  '/changelog': {
    title: { ja: '更新履歴', en: 'Changelog' },
    description: {
      ja: 'MediaDeck の各バージョンで追加・変更された内容。',
      en: 'What was added and changed in each version of MediaDeck.',
    },
  },
  '/privacy': {
    title: { ja: 'プライバシーポリシー', en: 'Privacy Policy' },
    description: {
      ja: 'MediaDeck のアプリ本体とサイトで扱う情報（フィードバックで受け取る内容、外部との通信）について。',
      en: 'What information the MediaDeck app and website handle, including feedback and network connections.',
    },
  },
  '/feedback': {
    title: { ja: 'フィードバック', en: 'Feedback' },
    description: {
      ja: '不具合の報告、機能のご要望、導入前のご質問を MediaDeck の開発者に送れます。',
      en: 'Send bug reports, feature requests, and questions to the MediaDeck developer.',
    },
  },
}

const docsMeta: Record<string, PageMeta> = Object.fromEntries(
  docPages.map((page) => [
    docPath(page),
    {
      title: { ja: `${page.title.ja} - ドキュメント`, en: `${page.title.en} - Documentation` },
      description: page.description,
    },
  ]),
)

const allPages: Record<string, PageMeta> = { ...staticPages, ...docsMeta }

/** 該当なしのパス（404） */
export const notFoundMeta: PageMeta = {
  title: { ja: 'ページが見つかりません', en: 'Page not found' },
  description: homeMeta.description,
  noindex: true,
}

const normalize = (path: string): string => (path.length > 1 ? path.replace(/\/+$/, '') : path)

export function findPageMeta(path: string): PageMeta | undefined {
  return allPages[normalize(path)]
}

/** `<title>` に入れる文字列（トップ以外は「… | MediaDeck」） */
export function documentTitle(meta: PageMeta, locale: Locale, path: string): string {
  const title = meta.title[locale]
  return normalize(path) === '/' ? title : `${title} | ${SITE_NAME}`
}

export const canonicalUrl = (path: string): string =>
  `${SITE_URL}${normalize(path) === '/' ? '/' : normalize(path)}`
