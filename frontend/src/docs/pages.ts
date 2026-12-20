import type { Component } from 'vue'
import type { Locale } from '@/i18n'

/**
 * ドキュメントのページ定義。
 * ルーター（`router/index.ts`）・目次（`DocsView.vue`）・ページ別のメタ情報（`seo.ts`）・sitemap は
 * すべてこの一覧から作るので、ページの追加・削除・並べ替えはここだけを変更する。
 */
export interface DocPage {
  /** `/docs/<slug>` */
  slug: string
  component: () => Promise<Component>
  title: Record<Locale, string>
  description: Record<Locale, string>
}

export const docPages: DocPage[] = [
  {
    slug: 'getting-started',
    component: () => import('@/views/docs/GettingStarted.vue'),
    title: { ja: 'はじめに', en: 'Getting Started' },
    description: {
      ja: 'MediaDeck の概要、動作環境、対応ファイル、インストールと最初の設定。',
      en: 'Overview, requirements, supported files, installation, and first-time setup of MediaDeck.',
    },
  },
  {
    slug: 'basic-operations',
    component: () => import('@/views/docs/BasicOperations.vue'),
    title: { ja: '基本操作', en: 'Basic Operations' },
    description: {
      ja: 'メイン画面の構成、タブとウィンドウ、表示モード、ファイルの開き方。',
      en: 'The main window, tabs and windows, view modes, and opening files.',
    },
  },
  {
    slug: 'repository',
    component: () => import('@/views/docs/Repository.vue'),
    title: { ja: 'リポジトリ管理', en: 'Repository Management' },
    description: {
      ja: 'フォルダの登録、フォルダ・アルバムによる整理。',
      en: 'Registering folders and organizing with folders and albums.',
    },
  },
  {
    slug: 'search-filter',
    component: () => import('@/views/docs/SearchFilter.vue'),
    title: { ja: '検索・フィルタリング', en: 'Search & Filtering' },
    description: {
      ja: 'トークン検索、prop. による条件指定、フィルタと並び替え。',
      en: 'Token search, prop. conditions, filters, and sorting.',
    },
  },
  {
    slug: 'tags',
    component: () => import('@/views/docs/Tags.vue'),
    title: { ja: 'タグ管理', en: 'Tag Management' },
    description: {
      ja: 'タグの付け方、カテゴリ・読み仮名・エイリアスの管理。',
      en: 'Tagging files and managing categories, readings, and aliases.',
    },
  },
  {
    slug: 'metadata',
    component: () => import('@/views/docs/Metadata.vue'),
    title: { ja: '詳細情報・メタデータ', en: 'Details & Metadata' },
    description: {
      ja: '詳細ペインに表示される情報と、評価・メモの編集。',
      en: 'Information in the detail pane and editing ratings and notes.',
    },
  },
  {
    slug: 'tools',
    component: () => import('@/views/docs/Tools.vue'),
    title: { ja: 'ツール', en: 'Tools' },
    description: {
      ja: '重複ファイルの検出、外部でのファイル変更の反映などのツール。',
      en: 'Tools such as duplicate detection and applying external file changes.',
    },
  },
  {
    slug: 'settings',
    component: () => import('@/views/docs/Settings.vue'),
    title: { ja: '設定', en: 'Settings' },
    description: {
      ja: '設定画面の各項目。',
      en: 'Every option in the Settings window.',
    },
  },
  {
    slug: 'map',
    component: () => import('@/views/docs/Map.vue'),
    title: { ja: 'マップビュー', en: 'Map View' },
    description: {
      ja: '撮影位置による地図表示と、地図からの検索。',
      en: 'Browsing photos on a map by capture location.',
    },
  },
]

export const docPath = (page: DocPage): string => `/docs/${page.slug}`
