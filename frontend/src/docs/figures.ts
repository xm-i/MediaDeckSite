export interface FigureMarker {
  readonly x: number
  readonly y: number
}

export interface DocFigureMeta {
  readonly aspect: string
  readonly todo: string
  readonly markers?: readonly FigureMarker[]
}

/**
 * ドキュメント全 24 図版の共通メタデータ（縦横比・撮影メモ・番号マーカー座標）。
 * 全言語で同じ座標・縦横比を使うため、Markdown 側には翻訳が必要な alt / caption / items だけを書く。
 */
export const docFigures = {
  'docs-folder-manager': {
    aspect: '5 / 3',
    todo: 'フォルダ管理: フォルダを 2〜3 件登録し 1 件を選択（右にフォルダ設定・スキャン状況）',
    markers: [
      { x: 10.5, y: 95 },
      { x: 25.5, y: 95 },
      { x: 50.5, y: 13 },
    ],
  },
  'docs-main-window': {
    aspect: '16 / 10',
    todo: 'メイン画面全体（グリッド表示、タブ 2〜3 個、左ペインはフォルダ、1 件選択して詳細ペインに情報とタグ）',
    markers: [
      { x: 49.5, y: 3.3 },
      { x: 84.8, y: 2.6 },
      { x: 8, y: 45 },
      { x: 39, y: 7.6 },
      { x: 43.2, y: 47.8 },
      { x: 88, y: 7.6 },
      { x: 59, y: 96 },
    ],
  },
  'docs-context-menu': {
    aspect: '8 / 7',
    todo: 'グリッドでファイルを右クリックしたメニュー（メニュー周辺だけ切り抜き）',
  },
  'docs-albums': {
    aspect: '7 / 4',
    todo: '左ペインのアルバムタブ（旅行/2024 などの階層、スマートアルバム 1〜2 個、右クリックメニューを開いた状態）。左ペイン周辺だけ切り抜き',
  },
  'docs-tag-input': {
    aspect: '9 / 10',
    todo: '詳細ペインの「タグを追加...」に読みで入力し候補が出た状態（例: ふじ → 富士山）。詳細ペインだけ切り抜き',
  },
  'docs-tag-manager': {
    aspect: '11 / 8',
    todo: 'タグ管理: カテゴリ数個、親子になったタグ（動物 > 猫）、読みとエイリアス 2 件のあるタグを選択',
    markers: [
      { x: 13, y: 7.4 },
      { x: 29.8, y: 7.4 },
      { x: 58, y: 9.8 },
      { x: 58.6, y: 41.3 },
      { x: 58.8, y: 71.8 },
    ],
  },
  'docs-detail-pane': {
    aspect: '5 / 6',
    todo: '詳細ペイン全体（EXIF のある写真を選択、評価・説明・タグ入り、メタデータを展開）。詳細ペインだけ縦長に切り抜き',
    markers: [
      { x: 29, y: 13.7 },
      { x: 9.5, y: 19 },
      { x: 15.5, y: 30.2 },
      { x: 69, y: 56.8 },
      { x: 17, y: 63.2 },
      { x: 19, y: 80.7 },
    ],
  },
  'docs-search-rows': {
    aspect: '3 / 1',
    todo: 'ツールバー部分だけ横長に切り抜き。1 行目: タグ「猫」+ prop.Rate >= 4 + 除外した単語、2 行目: タグ「犬」',
    markers: [
      { x: 2.6, y: 7.3 },
      { x: 33.0, y: 7.3 },
      { x: 50.5, y: 7.3 },
      { x: 23.8, y: 20.5 },
    ],
  },
  'docs-prop-dialog': {
    aspect: '10 / 7',
    todo: 'prop.Rate を選んで開いたプロパティ比較条件ダイアログ（演算子 >=、値 3）',
  },
  'docs-sort-manager': {
    aspect: '3 / 2',
    todo: '並べ替えの管理: 1 件を選んで項目 2 つを組み合わせた状態',
  },
  'docs-filter-manager': {
    aspect: '8 / 5',
    todo: 'フィルター管理: 条件 2〜3 件、1 件を選んでタグ・評価など項目 2 つを適用中',
  },
  'docs-grouping': {
    aspect: '16 / 10',
    todo: 'グループ化（撮影日時 または フォルダ）したグリッド、右側にグループ一覧を開いた状態',
    markers: [
      { x: 66.2, y: 5.2 },
      { x: 48.5, y: 12 },
      { x: 71.5, y: 12 },
    ],
  },
  'docs-map': {
    aspect: '16 / 10',
    todo: '地図表示（日本または旅行先、クラスターと単独ピンが混在、「この範囲を一覧表示」ボタンが見える）',
    markers: [
      { x: 62.3, y: 45.7 },
      { x: 66, y: 13 },
    ],
  },
  'docs-map-set-location': {
    aspect: '3 / 2',
    todo: '位置情報のないファイルを 3 件選び、地図を右クリックしたメニュー（周辺だけ切り抜き）',
  },
  'docs-detail-viewer': {
    aspect: '16 / 10',
    todo: '詳細表示で写真を表示（下にフィルムストリップ、右上のスライドショーボタンが見える）',
    markers: [
      { x: 30, y: 35 },
      { x: 41.4, y: 87.4 },
      { x: 74.8, y: 12.3 },
    ],
  },
  'docs-video-controls': {
    aspect: '16 / 7',
    todo: '詳細表示で動画を再生中、操作バーの「…」メニューを開いた状態（下側だけ横長に切り抜き）',
  },
  'docs-web-viewer-window': {
    aspect: '5 / 4',
    todo: 'Web ビューアのウィンドウ（実行中、QR コードと URL が表示。PIN はぼかすか再発行後に撮る）',
    markers: [
      { x: 34.5, y: 24.8 },
      { x: 65.5, y: 15.1 },
      { x: 33, y: 39.4 },
    ],
  },
  'docs-web-viewer-phone': {
    aspect: '9 / 19.5',
    todo: 'スマートフォンのブラウザで Web ビューアを開いた画面（サムネイル一覧、縦向き）',
  },
  'docs-duplicates': {
    aspect: '16 / 10',
    todo: '重複ファイル検出: 検出後、重複グループ 2〜3 個（名前の違う同一ファイル）',
  },
  'docs-file-sync': {
    aspect: '16 / 10',
    todo: 'ファイルの同期確認: 移動・名前変更・削除が数件ずつ',
  },
  'docs-thumbnail-picker': {
    aspect: '7 / 6',
    todo: '動画のサムネイル選択（動画プレビュー、現在のサムネイルと新しいサムネイル）',
  },
  'docs-bulk-thumbnail-picker': {
    aspect: '5 / 3',
    todo: 'サムネイル一括再生成: 動画とアーカイブを選んで開いた状態',
  },
  'docs-statistics': {
    aspect: '7 / 8',
    todo: '統計ウィンドウ全体',
  },
  'docs-settings': {
    aspect: '7 / 6',
    todo: '設定ウィンドウ「環境」ページ（左にページの一覧）',
  },
} as const satisfies Record<string, DocFigureMeta>

export type DocFigureName = keyof typeof docFigures
