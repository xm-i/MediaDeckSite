/** トップページの言語非依存な構造データ（画像名・縦横比・撮影メモ・入力例・リンク先） */
export interface HomeShotMeta {
  readonly name: string
  readonly todo: string
  readonly aspect?: string
  readonly maxWidth?: string
}

export type CoreShowcaseId = 'search' | 'tags' | 'map' | 'views'
export type SecondaryShowcaseId = 'web-viewer' | 'tidy'

export interface HomeShowcaseMeta {
  readonly id: CoreShowcaseId | SecondaryShowcaseId
  readonly example?: string
  readonly docsTo: string
  readonly shots: readonly HomeShotMeta[]
}

export const coreShowcaseIds: readonly CoreShowcaseId[] = ['search', 'tags', 'map', 'views']
export const secondaryShowcaseIds: readonly SecondaryShowcaseId[] = ['web-viewer', 'tidy']

export const heroShotMeta: HomeShotMeta = {
  name: 'home-hero',
  todo: 'メイン画面全体（グリッド表示、写真が多いライブラリ、詳細ペインにタグ）',
}

export const appearanceShotMeta: HomeShotMeta = {
  name: 'home-appearance',
  todo: 'ライトとダーク、アクセント色違いのウィンドウを並べた 1 枚（README の appearance と同じ構図）',
  aspect: '2 / 1',
}

export const showcaseMetas: readonly HomeShowcaseMeta[] = [
  {
    id: 'search',
    example: 'prop.Width >= 3840   prop.Rate >= 4   -draft',
    docsTo: '/docs/search-filter',
    shots: [
      {
        name: 'home-search',
        todo: 'OR の行が 2 行ある検索欄と、その結果のグリッド（ウィンドウ上半分）',
      },
    ],
  },
  {
    id: 'tags',
    docsTo: '/docs/tags',
    shots: [
      {
        name: 'home-tags',
        todo: 'タグ管理の右側の編集欄（親タグ・エイリアス 2 件のあるタグ）',
        aspect: '3 / 4',
        maxWidth: '380px',
      },
    ],
  },
  {
    id: 'map',
    docsTo: '/docs/map',
    shots: [
      {
        name: 'home-map',
        todo: '地図の一部を拡大（枚数付きのピン 3 つほどと「この範囲を一覧表示」ボタン）',
      },
    ],
  },
  {
    id: 'views',
    docsTo: '/docs/basic-operations',
    shots: [
      {
        name: 'home-views',
        todo: 'グループ化したグリッドの右半分とグループ一覧、グループ化のボタン',
      },
    ],
  },
  {
    id: 'web-viewer',
    docsTo: '/docs/web-viewer',
    shots: [
      {
        name: 'home-web-viewer',
        todo: 'スマートフォンのブラウザで開いた Web ビューアの一覧（縦向き）',
        aspect: '9 / 19.5',
        maxWidth: '240px',
      },
    ],
  },
  {
    id: 'tidy',
    docsTo: '/docs/tools',
    shots: [
      {
        name: 'home-duplicates',
        todo: '重複ファイル検出（検出後、グループ 2〜3 個）',
        aspect: '11 / 6',
      },
      {
        name: 'home-file-sync',
        todo: 'ファイルの同期確認（移動・削除が数件ずつ）',
        aspect: '11 / 3',
      },
    ],
  },
]

export const moreFeatureLinks: readonly string[] = [
  '/docs/viewer',
  '/docs/viewer',
  '/docs/viewer',
  '/docs/basic-operations',
  '/docs/basic-operations',
  '/docs/basic-operations',
  '/docs/tools',
  '/docs/shortcuts',
  '/download',
]
