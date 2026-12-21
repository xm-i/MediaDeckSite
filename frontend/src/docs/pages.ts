import type { Component } from 'vue'
import type { Locale } from '@/i18n'

/**
 * ドキュメントのページ定義。
 * ルーター（`router/index.ts`）・目次（`DocsView.vue`）・ページ別のメタ情報（`seo.ts`）・sitemap は
 * すべてこの一覧から作るので、ページの追加・削除・並べ替えはここだけを変更する。
 * 目次はこの順に並び、同じ `group` が続く範囲を 1 つの見出しにまとめる。
 */
export interface DocPage {
  /** `/docs/<slug>` */
  slug: string
  group: DocGroup
  component: () => Promise<Component>
  title: Record<Locale, string>
  description: Record<Locale, string>
}

export type DocGroup = 'start' | 'organize' | 'find' | 'view' | 'tools'

/** 目次の見出し */
export const docGroupTitles: Record<DocGroup, Record<Locale, string>> = {
  start: { ja: '使い始める', en: 'Get started' },
  organize: { ja: '整理する', en: 'Organize' },
  find: { ja: '探す', en: 'Find' },
  view: { ja: '見る', en: 'View' },
  tools: { ja: 'ツールと設定', en: 'Tools and settings' },
}

export const docPages: DocPage[] = [
  {
    slug: 'getting-started',
    group: 'start',
    component: () => import('@/views/docs/GettingStarted.vue'),
    title: { ja: 'はじめに', en: 'Getting started' },
    description: {
      ja: 'MediaDeck の概要、動作環境、インストール、フォルダの登録、対応ファイル、データの保存場所。',
      en: 'What MediaDeck is, requirements, installation, adding folders, supported files, and where your library is stored.',
    },
  },
  {
    slug: 'basic-operations',
    group: 'start',
    component: () => import('@/views/docs/BasicOperations.vue'),
    title: { ja: '画面と基本操作', en: 'The main window' },
    description: {
      ja: 'メイン画面の構成、タブとウィンドウ、4 つの表示、ファイルを開く・コピー・名前変更・移動・削除する方法。',
      en: 'The parts of the main window, tabs and windows, the four views, and opening, copying, renaming, moving, and deleting files.',
    },
  },
  {
    slug: 'repository',
    group: 'organize',
    component: () => import('@/views/docs/Repository.vue'),
    title: { ja: 'フォルダとアルバム', en: 'Folders and albums' },
    description: {
      ja: 'フォルダの登録とスキャン、フォルダグループ、アルバムとスマートアルバムでの整理。',
      en: 'Adding and scanning folders, folder groups, and organizing with albums and smart albums.',
    },
  },
  {
    slug: 'tags',
    group: 'organize',
    component: () => import('@/views/docs/Tags.vue'),
    title: { ja: 'タグ', en: 'Tags' },
    description: {
      ja: 'タグの付け方、カテゴリ・読み・エイリアス・親タグの管理、サイドバーのタグ一覧。',
      en: 'Tagging files, managing categories, readings, aliases, and parent tags, and the tag list in the sidebar.',
    },
  },
  {
    slug: 'metadata',
    group: 'organize',
    component: () => import('@/views/docs/Metadata.vue'),
    title: { ja: '詳細ペインと評価', en: 'Details, ratings, and notes' },
    description: {
      ja: '詳細ペインに表示される情報、評価・説明の編集、撮影日時とカメラ、読み込みエラーの対処。',
      en: 'What the detail pane shows, editing ratings and descriptions, date taken and camera, and fixing read errors.',
    },
  },
  {
    slug: 'search-filter',
    group: 'find',
    component: () => import('@/views/docs/SearchFilter.vue'),
    title: { ja: '検索', en: 'Search' },
    description: {
      ja: '検索欄のトークン、OR の行と除外、prop. と meta. による条件、検索の履歴。',
      en: 'Search tokens, OR rows and exclusions, prop. and meta. conditions, and search history.',
    },
  },
  {
    slug: 'sort-filter-group',
    group: 'find',
    component: () => import('@/views/docs/SortFilterGroup.vue'),
    title: { ja: '並べ替え・フィルター・グループ化', en: 'Sort, filter, and group' },
    description: {
      ja: '並べ替え・フィルター・グループ化の使い方と、プリセットの管理。',
      en: 'Sorting, filtering, and grouping results, and managing presets.',
    },
  },
  {
    slug: 'map',
    group: 'find',
    component: () => import('@/views/docs/Map.vue'),
    title: { ja: '地図', en: 'Map' },
    description: {
      ja: '撮影場所を地図で見る、地図の範囲で探す、位置情報のないファイルに場所を設定する。',
      en: 'Seeing where photos were taken, finding files by map area, and setting a location for files without one.',
    },
  },
  {
    slug: 'viewer',
    group: 'view',
    component: () => import('@/views/docs/Viewer.vue'),
    title: { ja: '詳細ビューア', en: 'Detail viewer' },
    description: {
      ja: 'ズーム・全画面・スライドショー、動画の操作、PDF とアーカイブのページ送り、外部プログラムで開く。',
      en: 'Zoom, full screen, slideshows, video controls, paging through PDFs and archives, and opening files in other apps.',
    },
  },
  {
    slug: 'web-viewer',
    group: 'view',
    component: () => import('@/views/docs/WebViewer.vue'),
    title: { ja: 'Web ビューア', en: 'Web viewer' },
    description: {
      ja: 'スマートフォンやタブレットのブラウザからライブラリを見る。接続方法、PIN と HTTPS。',
      en: 'Browsing your library from a phone or tablet browser: connecting, PIN, and HTTPS.',
    },
  },
  {
    slug: 'tools',
    group: 'tools',
    component: () => import('@/views/docs/Tools.vue'),
    title: { ja: 'ツール', en: 'Tools' },
    description: {
      ja: '重複ファイル検出、ファイル変更の確認、サムネイルの選択と一括再生成、統計。',
      en: 'Duplicate File Finder, reviewing file changes, choosing and regenerating thumbnails, and Statistics.',
    },
  },
  {
    slug: 'settings',
    group: 'tools',
    component: () => import('@/views/docs/Settings.vue'),
    title: { ja: '設定', en: 'Settings' },
    description: {
      ja: '設定画面の各ページの項目と、データの保存場所の変更。',
      en: 'Every page of the Settings window, and changing where your library is stored.',
    },
  },
  {
    slug: 'shortcuts',
    group: 'tools',
    component: () => import('@/views/docs/Shortcuts.vue'),
    title: { ja: 'キーボードショートカット', en: 'Keyboard shortcuts' },
    description: {
      ja: 'MediaDeck で使えるキーボードショートカットの一覧。',
      en: 'All keyboard shortcuts in MediaDeck.',
    },
  },
]

export const docPath = (page: DocPage): string => `/docs/${page.slug}`
