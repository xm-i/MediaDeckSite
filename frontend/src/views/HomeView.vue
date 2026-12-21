<script setup lang="ts">
import { computed } from 'vue'
import { useLocale, type Locale } from '@/i18n'
import AppScreenshot from '@/components/AppScreenshot.vue'
import { SAMPLE_CREDITS_URL, WIKIMEDIA_COMMONS_URL } from '@/links'

interface Shot {
  /** `src/assets/screenshots/<name>.png` */
  name: string
  alt: string
  /** 画像がないときの枠に出す撮影内容（開発中だけ） */
  todo: string
  aspect?: string
  /** 表示幅の上限（縦長の画像が大きくなりすぎないようにする） */
  maxWidth?: string
}

/** 画面写真と並べて紹介する主な機能 */
interface Showcase {
  id: string
  title: string
  lead: string
  points: string[]
  /** 本文の下に等幅で示す入力例（任意） */
  example?: string
  docs: { label: string; to: string }
  shots: Shot[]
}

interface MoreFeature {
  title: string
  body: string
  to: string
}

interface MediaRow {
  kind: string
  formats: string
  note: string
}

interface Spec {
  label: string
  value: string
}

interface HomeMessages {
  heroTitle: string
  heroLead: string
  heroMeta: string
  download: string
  readDocs: string
  heroShot: Shot
  featuresTitle: string
  featuresLead: string
  showcases: Showcase[]
  moreTitle: string
  moreLead: string
  more: MoreFeature[]
  appearanceTitle: string
  appearanceLead: string
  appearanceShot: Shot
  mediaTitle: string
  mediaLead: string
  mediaHead: { kind: string; formats: string; note: string }
  media: MediaRow[]
  mediaNote: string
  specsTitle: string
  specsLead: string
  specs: Spec[]
  creditPrefix: string
  creditMiddle: string
  creditLink: string
  creditSuffix: string
}

const messages: Record<Locale, HomeMessages> = {
  ja: {
    heroTitle: '数万件の写真と動画を、タグと条件ですぐに探せる。',
    heroLead:
      'MediaDeck は Windows 用の無料のメディア管理アプリです。写真・動画・PDF・アーカイブが入ったフォルダを登録するだけで、移動もコピーもせずに、検索・タグ付け・地図表示ができるライブラリになります。',
    heroMeta: 'Windows 10 (1809) 以降・無料・オープンソース (GNU GPL v3.0)・11 言語',
    download: 'ダウンロード',
    readDocs: 'ドキュメントを読む',
    heroShot: {
      name: 'home-hero',
      alt: 'MediaDeck のメイン画面。左にフォルダの一覧、中央に写真のサムネイル、右に選択したファイルの詳細とタグ。',
      todo: 'メイン画面全体（グリッド表示、写真が多いライブラリ、詳細ペインにタグ）',
    },
    featuresTitle: '主な機能',
    featuresLead:
      '読み込みの途中でも一覧・検索・タグ付けができるので、数万件のライブラリでも待たされません。ファイルは登録したフォルダに置いたまま、ライブラリ（データベースとサムネイル）も PC の中に保存されます。',
    showcases: [
      {
        id: 'search',
        title: '思いついた条件で、そのまま探せる',
        lead: 'タグ・フォルダ・アルバム・単語を検索欄に並べて組み合わせます。',
        points: [
          '1 行の条件は AND、「＋ OR」で行を足すと OR',
          'トークンを右クリック、または -単語 で除外',
          'prop. で解像度・評価・ファイルサイズ・撮影日時・再生時間などを比較',
          'よく使う検索はスマートアルバムに。開くたびに最新の結果になります',
          '並べ替えとフィルターはプリセットとして保存してワンクリックで切り替え',
        ],
        example: 'prop.Width >= 3840   prop.Rate >= 4   -draft',
        docs: { label: '検索の使い方', to: '/docs/search-filter' },
        shots: [
          {
            name: 'home-search',
            alt: '検索欄にタグ waterfalls と単語 japan の条件が 2 行並び、どちらかに当てはまる写真が下に一覧表示されている。',
            todo: 'OR の行が 2 行ある検索欄と、その結果のグリッド（ウィンドウ上半分）',
          },
        ],
      },
      {
        id: 'tags',
        title: '表記ゆれに強いタグ',
        lead: 'タグには読みと別名（エイリアス）を付けられます。「富士山」「ふじさん」「Mt. Fuji」のどれでも同じタグが見つかります。',
        points: [
          'カテゴリで分類し、親子にもできます（動物 > 猫）。親で探すと子のタグのファイルも見つかります',
          '複数のファイルにまとめてタグ付け。入力中に候補が出ます',
          '評価とメモを付けて、それで検索・並べ替え',
        ],
        docs: { label: 'タグの使い方', to: '/docs/tags' },
        shots: [
          {
            name: 'home-tags',
            alt: 'タグ管理でタグ Mt. Fuji を編集している画面。親タグと、読み付きのエイリアスが 2 つ設定されている。',
            todo: 'タグ管理の右側の編集欄（親タグ・エイリアス 2 件のあるタグ）',
            aspect: '3 / 4',
            maxWidth: '480px',
          },
        ],
      },
      {
        id: 'map',
        title: '撮った場所から見返す',
        lead: '写真の位置情報を読み取り、撮影地点ごとに地図に並べます。',
        points: [
          '近い写真はまとめて表示され、拡大すると分かれます',
          '「この範囲を一覧表示」で、表示中の範囲の写真だけを一覧に',
          '位置情報のない写真は、地図を右クリックして場所を設定。ライブラリにだけ保存し、ファイルは書き換えません',
        ],
        docs: { label: '地図の使い方', to: '/docs/map' },
        shots: [
          {
            name: 'home-map',
            alt: '地図の上に写真のピンが並び、まとまった枚数が数字で付いている。右上に「List items in this area」ボタン。',
            todo: '地図の一部を拡大（枚数付きのピン 3 つほどと「この範囲を一覧表示」ボタン）',
          },
        ],
      },
      {
        id: 'views',
        title: '大きなライブラリを見渡す',
        lead: '日付・フォルダ・解像度・サイズ・評価などでグループ分けし、右側の一覧からすぐに目的のグループへ移れます。',
        points: [
          'グリッド・リスト・詳細・地図の 4 つの表示をいつでも切り替え',
          'ブラウザのようなタブと複数ウィンドウ。タブごとに検索・並べ替え・レイアウトを記憶',
          '詳細表示ではズーム、F11 で全画面、F5 でスライドショー',
        ],
        docs: { label: '画面と基本操作', to: '/docs/basic-operations' },
        shots: [
          {
            name: 'home-views',
            alt: '評価でグループ分けしたサムネイルと、評価ごとの件数が並ぶ右側のグループ一覧。',
            todo: 'グループ化したグリッドの右半分とグループ一覧、グループ化のボタン',
          },
        ],
      },
      {
        id: 'web-viewer',
        title: 'スマートフォンからも見られる',
        lead: 'Web ビューアを開始して QR コードを読み取ると、スマートフォンやタブレットのブラウザでライブラリを見られます。アプリのインストールは不要です。',
        points: [
          'タグやフォルダの候補付きで検索し、写真や動画を表示',
          'HEIC・RAW・MKV・WMV など、ブラウザで表示できない形式はその場で変換',
          '接続できるのは同じ LAN の端末だけ。PIN と HTTPS も使えます',
        ],
        docs: { label: 'Web ビューアの使い方', to: '/docs/web-viewer' },
        shots: [
          {
            name: 'home-web-viewer',
            alt: 'スマートフォンのブラウザで表示した MediaDeck の Web ビューア。',
            todo: 'スマートフォンのブラウザで開いた Web ビューアの一覧（縦向き）',
            aspect: '9 / 19.5',
            maxWidth: '300px',
          },
        ],
      },
      {
        id: 'tidy',
        title: 'ライブラリを整ったまま保つ',
        lead: '名前が違っても中身が同じファイルを見つけ、エクスプローラーでの移動や削除も見逃しません。',
        points: [
          '重複ファイル検出で同じ内容のファイルをまとめて表示し、その場でごみ箱へ',
          '外での移動・名前変更・削除を検出し、どの変更を反映するかを選べます',
          '統計でタグなし・評価なしのファイルを数え、クリックでその一覧へ',
        ],
        docs: { label: 'ツールの使い方', to: '/docs/tools' },
        shots: [
          {
            name: 'home-duplicates',
            alt: '同じ内容のファイルをグループで表示した重複ファイル検出の画面。',
            todo: '重複ファイル検出（検出後、グループ 2〜3 個）',
            aspect: '11 / 6',
          },
          {
            name: 'home-file-sync',
            alt: 'MediaDeck の外で追加・移動・削除されたファイルの一覧。',
            todo: 'ファイルの同期確認（移動・削除が数件ずつ）',
            aspect: '11 / 3',
          },
        ],
      },
    ],
    moreTitle: 'そのほかの機能',
    moreLead: '毎日の整理を少しずつ楽にする機能です。',
    more: [
      {
        title: 'サムネイルの位置から開く',
        body: '動画はサムネイルの場面から再生、アーカイブはサムネイルのページから表示。外部プログラムにも位置を渡せます。',
        to: '/docs/viewer',
      },
      {
        title: '動画の操作',
        body: '再生速度、10 秒スキップ、A-B リピート、音声と字幕の切り替え、静止画の保存。',
        to: '/docs/viewer',
      },
      {
        title: 'アーカイブを読む',
        body: 'ZIP・7z・RAR の中の画像を、展開せずに PageUp / PageDown でめくれます。',
        to: '/docs/viewer',
      },
      {
        title: 'ファイルの操作',
        body: 'F2 で名前の変更、登録フォルダ内への移動、ごみ箱へ移動。評価とタグは引き継がれます。',
        to: '/docs/basic-operations',
      },
      {
        title: 'ほかのアプリへ',
        body: 'エクスプローラーなどへドラッグしてコピー。画像そのものやファイルパスもコピーできます。',
        to: '/docs/basic-operations',
      },
      {
        title: 'ドロップで登録',
        body: 'ファイルやフォルダをドロップすると、そのフォルダをライブラリに追加してスキャンします。',
        to: '/docs/basic-operations',
      },
      {
        title: 'サムネイルを選ぶ',
        body: '動画は好きなコマ、PDF は好きなページをサムネイルに。まとめて作り直すこともできます。',
        to: '/docs/tools',
      },
      {
        title: 'キーボードで操作',
        body: 'Ctrl+F で検索、Ctrl+T で新しいタブ、Alt+← で前の検索に戻るなど。',
        to: '/docs/shortcuts',
      },
      {
        title: 'アプリの中で更新',
        body: 'Microsoft Store 版もポータブル版も、新しい版が出たらアプリからそのまま更新できます。',
        to: '/download',
      },
    ],
    appearanceTitle: 'Windows になじむ見た目',
    appearanceLead:
      'Fluent デザインで、ライト／ダークは Windows の設定に合わせて切り替わります。アクセント色は 5 種類から選べ、表示言語は 11 言語に対応しています。',
    appearanceShot: {
      name: 'home-appearance',
      alt: 'ライトテーマとダークテーマで表示した MediaDeck のウィンドウ。',
      todo: 'ライトとダーク、アクセント色違いのウィンドウを並べた 1 枚（README の appearance と同じ構図）',
      aspect: '2 / 1',
    },
    mediaTitle: '対応しているファイル',
    mediaLead: '写真・動画・PDF・アーカイブを同じライブラリで扱えます。',
    mediaHead: { kind: '種類', formats: '形式', note: '補足' },
    media: [
      {
        kind: '画像',
        formats:
          'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (RAF), ICO, PCX, Netpbm など',
        note: '撮影日時・カメラ・位置情報などを自動で読み取ります',
      },
      {
        kind: '動画',
        formats: 'MP4, MKV, AVI, MOV, WebM, WMV など FFmpeg で読める形式',
        note: '好きな場面をサムネイルにできます',
      },
      { kind: 'PDF', formats: 'PDF', note: 'ページのプレビューとサムネイル' },
      {
        kind: 'アーカイブ',
        formats: 'ZIP, 7z, RAR',
        note: '展開せずに中の画像をサムネイルにし、ページをめくって読めます',
      },
    ],
    mediaNote:
      '7z と RAR は新しくインストールした場合に最初から対象になります。以前の版から使っている場合や、既定の対象に含まれない画像形式（WebP・PSD・RAW など）を読み込みたい場合は、設定の「対象拡張子」に追加してください。',
    specsTitle: '動作環境',
    specsLead: 'インストール方法と使い方はドキュメントにまとめています。',
    specs: [
      { label: '対応 OS', value: 'Windows 10 (1809) 以降 / Windows 11（x64・ARM64）' },
      { label: '入手方法', value: 'Microsoft Store またはポータブル版（zip）' },
      {
        label: '表示言語',
        value:
          '日本語、英語、簡体字中国語、繁体字中国語、韓国語、ドイツ語、スペイン語、フランス語、ポルトガル語（ブラジル）、ロシア語、イタリア語',
      },
      { label: 'ライセンス', value: '無料・オープンソース (GNU GPL v3.0)' },
    ],
    creditPrefix: '画面写真のサンプルの写真と動画は ',
    creditMiddle: ' のもの（CC BY・CC BY-SA・CC0・パブリックドメイン）です。作者とライセンスは',
    creditLink: 'クレジット一覧',
    creditSuffix: 'を参照してください。',
  },
  en: {
    heroTitle: 'Find any photo or video in a library of tens of thousands.',
    heroLead:
      'MediaDeck is a free media manager for Windows. Add the folders where your photos, videos, PDFs, and archives already live, and they become a library you can search, tag, and see on a map, without moving or copying anything.',
    heroMeta: 'Windows 10 (1809) or later · Free · Open source (GNU GPL v3.0) · 11 languages',
    download: 'Download',
    readDocs: 'Read the docs',
    heroShot: {
      name: 'home-hero',
      alt: 'MediaDeck main window: the folder list on the left, photo thumbnails in the middle, and details and tags of the selected file on the right.',
      todo: '',
    },
    featuresTitle: 'Features',
    featuresLead:
      'You can browse, search, and tag while files are still loading, so even a library of tens of thousands never keeps you waiting. Files stay in your folders, and the library (database and thumbnails) stays on your PC.',
    showcases: [
      {
        id: 'search',
        title: 'Search the way you think',
        lead: 'Line up tags, folders, albums, and words in the search bar and combine them.',
        points: [
          'Conditions in a row are combined with AND; add rows with "+ OR" for OR',
          'Exclude with a right-click on a token or by typing -word',
          'Compare resolution, rating, file size, date taken, duration, and more with prop.',
          'Save a search as a smart album that shows the latest results every time',
          'Save sort orders and filters as presets and switch with one click',
        ],
        example: 'prop.Width >= 3840   prop.Rate >= 4   -draft',
        docs: { label: 'How search works', to: '/docs/search-filter' },
        shots: [
          {
            name: 'home-search',
            alt: 'Two rows in the search bar, the tag waterfalls and the word japan, with the photos that match either one listed below.',
            todo: '',
          },
        ],
      },
      {
        id: 'tags',
        title: 'Tags that handle spelling variations',
        lead: 'Give a tag a reading and aliases, and "Mt. Fuji", "Fujisan", and "富士山" all find it.',
        points: [
          'Sort tags into categories and nest them (Animal > Cat). Searching the parent also finds its children',
          'Tag many files at once, with suggestions as you type',
          'Add ratings and notes, then search and sort by them',
        ],
        docs: { label: 'How tags work', to: '/docs/tags' },
        shots: [
          {
            name: 'home-tags',
            alt: 'The tag Mt. Fuji being edited in the Tag Manager, with a parent tag and two aliases with readings.',
            todo: '',
            aspect: '3 / 4',
            maxWidth: '480px',
          },
        ],
      },
      {
        id: 'map',
        title: 'See where your photos were taken',
        lead: 'Locations are read from your photos and shown on a map.',
        points: [
          'Nearby photos are grouped and split apart as you zoom in',
          '"List items in this area" lists only the photos in the visible area',
          'Set a location for photos without one by right-clicking the map. It is stored in the library only; your files are not changed',
        ],
        docs: { label: 'How the map works', to: '/docs/map' },
        shots: [
          {
            name: 'home-map',
            alt: 'Photo pins on the map with the number of photos at each place, and the List items in this area button at the top right.',
            todo: '',
          },
        ],
      },
      {
        id: 'views',
        title: 'Get an overview of a large library',
        lead: 'Group by date, folder, resolution, size, rating, and more, and jump to any group from the list on the right.',
        points: [
          'Switch between grid, list, detail, and map views at any time',
          'Tabs and multiple windows, like a browser. Each tab remembers its search, sort, and layout',
          'Zoom in the detail view, F11 for full screen, F5 for a slideshow',
        ],
        docs: { label: 'The main window', to: '/docs/basic-operations' },
        shots: [
          {
            name: 'home-views',
            alt: 'Thumbnails grouped by rating, with the group list on the right.',
            todo: '',
          },
        ],
      },
      {
        id: 'web-viewer',
        title: 'Browse from your phone',
        lead: 'Start the Web viewer and scan the QR code to open your library in the browser of a phone or tablet. Nothing to install.',
        points: [
          'Search with tag and folder suggestions, and view photos and videos',
          'Formats browsers cannot show, such as HEIC, RAW, MKV, and WMV, are converted on the fly',
          'Only devices on the same local network can connect. PIN and HTTPS are available',
        ],
        docs: { label: 'How the Web viewer works', to: '/docs/web-viewer' },
        shots: [
          {
            name: 'home-web-viewer',
            alt: 'The MediaDeck Web viewer in a phone browser.',
            todo: '',
            aspect: '9 / 19.5',
            maxWidth: '300px',
          },
        ],
      },
      {
        id: 'tidy',
        title: 'Keep the library tidy',
        lead: 'Find identical files even when their names differ, and catch files moved or deleted in File Explorer.',
        points: [
          'The Duplicate File Finder groups identical files so you can move extras to the Recycle Bin',
          'Moves, renames, and deletions made outside are detected, and you choose which to apply',
          'Statistics counts untagged and unrated files; select one to list them',
        ],
        docs: { label: 'How the tools work', to: '/docs/tools' },
        shots: [
          {
            name: 'home-duplicates',
            alt: 'The Duplicate File Finder showing groups of identical files.',
            todo: '',
            aspect: '11 / 6',
          },
          {
            name: 'home-file-sync',
            alt: 'A list of files added, moved, or deleted outside MediaDeck.',
            todo: '',
            aspect: '11 / 3',
          },
        ],
      },
    ],
    moreTitle: 'More features',
    moreLead: 'Small things that make everyday organizing easier.',
    more: [
      {
        title: 'Start at the thumbnail',
        body: 'Play a video from the moment in its thumbnail, or open an archive at that page. External programs can get the position too.',
        to: '/docs/viewer',
      },
      {
        title: 'Video controls',
        body: 'Playback speed, 10-second skips, A-B repeat, audio and subtitle tracks, and still images.',
        to: '/docs/viewer',
      },
      {
        title: 'Read archives',
        body: 'Turn the pages of images inside ZIP, 7z, and RAR files with PageUp / PageDown, without extracting them.',
        to: '/docs/viewer',
      },
      {
        title: 'File operations',
        body: 'Rename with F2, move within your library folders, or move to the Recycle Bin. Ratings and tags are kept.',
        to: '/docs/basic-operations',
      },
      {
        title: 'To other apps',
        body: 'Drag files to File Explorer and other apps to copy them, or copy the image itself or its path.',
        to: '/docs/basic-operations',
      },
      {
        title: 'Drop to add',
        body: 'Drop files or folders to add their folder to the library and scan it.',
        to: '/docs/basic-operations',
      },
      {
        title: 'Choose thumbnails',
        body: 'Use any frame of a video or any page of a PDF as its thumbnail, or regenerate them in bulk.',
        to: '/docs/tools',
      },
      {
        title: 'Keyboard shortcuts',
        body: 'Ctrl+F to search, Ctrl+T for a new tab, Alt+← to go back to the previous search, and more.',
        to: '/docs/shortcuts',
      },
      {
        title: 'Updates in the app',
        body: 'Both the Microsoft Store and portable versions update themselves when a new version is out.',
        to: '/download',
      },
    ],
    appearanceTitle: 'Looks at home on Windows',
    appearanceLead:
      'Fluent design with light and dark themes that follow your Windows setting, five accent colors to choose from, and a user interface in 11 languages.',
    appearanceShot: {
      name: 'home-appearance',
      alt: 'MediaDeck windows in the light and dark themes.',
      todo: '',
      aspect: '2 / 1',
    },
    mediaTitle: 'Supported files',
    mediaLead: 'Photos, videos, PDFs, and archives in one library.',
    mediaHead: { kind: 'Type', formats: 'Formats', note: 'Notes' },
    media: [
      {
        kind: 'Images',
        formats:
          'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (RAF), ICO, PCX, Netpbm, and more',
        note: 'Date taken, camera, location, and more are read automatically',
      },
      {
        kind: 'Videos',
        formats: 'MP4, MKV, AVI, MOV, WebM, WMV, and other formats FFmpeg can read',
        note: 'Pick any frame as the thumbnail',
      },
      { kind: 'PDF', formats: 'PDF', note: 'Page previews and thumbnails' },
      {
        kind: 'Archives',
        formats: 'ZIP, 7z, RAR',
        note: 'An image inside becomes the thumbnail, and you can turn the pages without extracting',
      },
    ],
    mediaNote:
      '7z and RAR are included by default for new installs. If you have used an earlier version, or want to scan image formats not included by default (such as WebP, PSD, or RAW), add their extensions under "File extensions to scan" in Settings.',
    specsTitle: 'System requirements',
    specsLead: 'Installation and usage are covered in the documentation.',
    specs: [
      { label: 'OS', value: 'Windows 10 (1809) or later / Windows 11 (x64, ARM64)' },
      { label: 'Get it from', value: 'Microsoft Store or the portable zip' },
      {
        label: 'Languages',
        value:
          'English, Japanese, Simplified Chinese, Traditional Chinese, Korean, German, Spanish, French, Brazilian Portuguese, Russian, and Italian',
      },
      { label: 'License', value: 'Free and open source (GNU GPL v3.0)' },
    ],
    creditPrefix: 'Sample photos and videos in the screenshots are from ',
    creditMiddle:
      ' under CC BY, CC BY-SA, CC0, or public domain. Authors and licenses are listed in the ',
    creditLink: 'credits',
    creditSuffix: '.',
  },
}

const { locale } = useLocale()
const t = computed(() => messages[locale.value])
/** 撮影内容のメモは日本語だけに書いているので、英語表示でも日本語のものを使う */
const todoOf = (shot: Shot): string =>
  shot.todo ||
  [
    messages.ja.heroShot,
    messages.ja.appearanceShot,
    ...messages.ja.showcases.flatMap((s) => s.shots),
  ].find((item) => item.name === shot.name)?.todo ||
  ''
</script>

<template>
  <main id="main" class="home">
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title" class="hero-title">{{ t.heroTitle }}</h1>
        <p class="hero-lead">{{ t.heroLead }}</p>
        <div class="hero-actions">
          <router-link to="/download" class="btn btn-primary btn-lg">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12" />
              <path d="m7 10 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            {{ t.download }}
          </router-link>
          <router-link to="/docs" class="btn btn-secondary btn-lg">{{ t.readDocs }}</router-link>
        </div>
        <p class="hero-meta">{{ t.heroMeta }}</p>
      </div>
      <div class="hero-shot">
        <AppScreenshot
          :name="t.heroShot.name"
          :alt="t.heroShot.alt"
          :todo="todoOf(t.heroShot)"
          class="window-shot"
          sizes="(max-width: 960px) 100vw, 680px"
          eager
        />
      </div>
    </section>

    <section id="features" class="band" aria-labelledby="features-title">
      <div class="container">
        <header class="section-head">
          <h2 id="features-title" class="section-title">{{ t.featuresTitle }}</h2>
          <p class="section-lead">{{ t.featuresLead }}</p>
        </header>
        <article
          v-for="(item, index) in t.showcases"
          :id="item.id"
          :key="item.id"
          :class="['showcase', { 'showcase-reverse': index % 2 === 1 }]"
          :aria-labelledby="`${item.id}-title`"
        >
          <div class="showcase-copy">
            <h3 :id="`${item.id}-title`" class="showcase-title">{{ item.title }}</h3>
            <p class="showcase-lead">{{ item.lead }}</p>
            <ul class="plain-list">
              <li v-for="point in item.points" :key="point">{{ point }}</li>
            </ul>
            <code v-if="item.example" class="feature-example">{{ item.example }}</code>
            <p class="showcase-docs">
              <router-link :to="item.docs.to" class="text-link"
                >{{ item.docs.label }} →</router-link
              >
            </p>
          </div>
          <div class="showcase-shots" :style="{ maxWidth: item.shots[0]?.maxWidth }">
            <AppScreenshot
              v-for="shot in item.shots"
              :key="shot.name"
              :name="shot.name"
              :alt="shot.alt"
              :todo="todoOf(shot)"
              :aspect="shot.aspect"
              class="window-shot"
              :sizes="`(max-width: 960px) 100vw, ${shot.maxWidth ?? '680px'}`"
            />
          </div>
        </article>
      </div>
    </section>

    <section id="more" class="section container" aria-labelledby="more-title">
      <header class="section-head">
        <h2 id="more-title" class="section-title">{{ t.moreTitle }}</h2>
        <p class="section-lead">{{ t.moreLead }}</p>
      </header>
      <dl class="feature-list">
        <div v-for="item in t.more" :key="item.title" class="feature">
          <dt class="feature-title">
            <router-link :to="item.to">{{ item.title }}</router-link>
          </dt>
          <dd class="feature-body">
            <p>{{ item.body }}</p>
          </dd>
        </div>
      </dl>
    </section>

    <section id="appearance" class="band" aria-labelledby="appearance-title">
      <div class="container">
        <header class="section-head">
          <h2 id="appearance-title" class="section-title">{{ t.appearanceTitle }}</h2>
          <p class="section-lead">{{ t.appearanceLead }}</p>
        </header>
        <AppScreenshot
          :name="t.appearanceShot.name"
          :alt="t.appearanceShot.alt"
          :todo="todoOf(t.appearanceShot)"
          :aspect="t.appearanceShot.aspect"
          sizes="(max-width: 1200px) 100vw, 1120px"
        />
      </div>
    </section>

    <section id="media" class="section container" aria-labelledby="media-title">
      <header class="section-head">
        <h2 id="media-title" class="section-title">{{ t.mediaTitle }}</h2>
        <p class="section-lead">{{ t.mediaLead }}</p>
      </header>
      <table class="media-table">
        <thead>
          <tr>
            <th scope="col">{{ t.mediaHead.kind }}</th>
            <th scope="col">{{ t.mediaHead.formats }}</th>
            <th scope="col">{{ t.mediaHead.note }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in t.media" :key="row.kind">
            <th scope="row">{{ row.kind }}</th>
            <td>{{ row.formats }}</td>
            <td class="media-note">{{ row.note }}</td>
          </tr>
        </tbody>
      </table>
      <p class="media-footnote">{{ t.mediaNote }}</p>
    </section>

    <section id="requirements" class="band" aria-labelledby="specs-title">
      <div class="container specs">
        <div class="specs-copy">
          <h2 id="specs-title" class="section-title">{{ t.specsTitle }}</h2>
          <p class="section-lead">{{ t.specsLead }}</p>
          <div class="hero-actions">
            <router-link to="/download" class="btn btn-primary btn-md">
              {{ t.download }}
            </router-link>
            <router-link to="/docs" class="btn btn-secondary btn-md">{{ t.readDocs }}</router-link>
          </div>
        </div>
        <dl class="spec-list">
          <div v-for="spec in t.specs" :key="spec.label" class="spec">
            <dt>{{ spec.label }}</dt>
            <dd>{{ spec.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <p class="credit container">
      {{ t.creditPrefix
      }}<a :href="WIKIMEDIA_COMMONS_URL" target="_blank" rel="noopener noreferrer"
        >Wikimedia Commons</a
      >{{ t.creditMiddle
      }}<a :href="SAMPLE_CREDITS_URL" target="_blank" rel="noopener noreferrer">{{
        t.creditLink
      }}</a
      >{{ t.creditSuffix }}
    </p>
  </main>
</template>

<style scoped>
.home {
  padding-top: var(--header-height);
}

/* Hero: 左に文章、右にアプリ画面 */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 11fr) minmax(0, 13fr);
  gap: var(--space-12);
  align-items: center;
  padding-top: var(--space-16);
  padding-bottom: var(--space-16);
}

.hero-title {
  font-size: var(--text-display);
  font-weight: 600;
  line-height: 1.25;
  margin-bottom: var(--space-5);
  text-wrap: balance;
  word-break: auto-phrase;
}

.hero-lead {
  font-size: var(--text-body-large);
  color: var(--text-secondary);
  max-width: 34em;
  margin-bottom: var(--space-8);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero-meta {
  margin-top: var(--space-5);
  font-size: var(--text-small);
  color: var(--text-muted);
}

.window-shot {
  overflow: hidden;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-window);
}

/* Sections */
.section {
  padding-top: var(--space-20);
  padding-bottom: var(--space-20);
}

.band {
  padding: var(--space-20) 0;
  background-color: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.section-head {
  margin-bottom: var(--space-10);
}

.section-title {
  font-size: var(--text-title);
  margin-bottom: var(--space-2);
}

.section-lead {
  color: var(--text-secondary);
  max-width: 40em;
}

.sub-title {
  font-size: var(--text-subtitle);
  margin: var(--space-10) 0 var(--space-3);
}

/* そのほかの機能: 罫線で区切った3列 */
.feature-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--space-12);
}

.feature {
  padding: var(--space-6) 0;
  border-top: 1px solid var(--border-subtle);
}

.feature-title {
  font-family: var(--font-display);
  font-size: var(--text-body-large);
  font-weight: 600;
  margin-bottom: var(--space-2);
}

.feature-title a {
  color: var(--text-primary);
}

.feature-title a:hover {
  color: var(--accent-text);
}

.feature-body {
  color: var(--text-secondary);
  font-size: var(--text-small);
}

.feature-body p {
  max-width: 36em;
}

.feature-example {
  display: inline-block;
  margin-top: var(--space-3);
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-small);
  color: var(--text-primary);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  white-space: pre;
  overflow-x: auto;
  max-width: 100%;
}

/* 主な機能: 文章と画面写真を左右交互に */
.showcase {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-12);
  align-items: center;
  padding: var(--space-12) 0;
  border-top: 1px solid var(--border-subtle);
}

/* 左右を入れ替えても、画像の側を広い列にする */
.showcase-reverse {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.showcase-reverse .showcase-copy {
  order: 2;
}

.showcase-title {
  font-size: var(--text-subtitle);
  margin-bottom: var(--space-2);
}

.showcase-lead {
  color: var(--text-secondary);
}

.showcase-docs {
  margin-top: var(--space-5);
  font-size: var(--text-small);
}

.text-link {
  color: var(--accent-text);
}

.text-link:hover {
  text-decoration: underline;
}

.showcase-shots {
  display: grid;
  gap: var(--space-4);
  justify-self: center;
  width: 100%;
}

.plain-list {
  margin-top: var(--space-5);
  padding-left: 1.25em;
  color: var(--text-secondary);
}

.plain-list li + li {
  margin-top: var(--space-1);
}

.spec-list {
  display: grid;
}

.spec {
  display: grid;
  grid-template-columns: 7em minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--border-subtle);
}

.spec dt {
  font-weight: 600;
}

.spec dd {
  color: var(--text-secondary);
}

/* Media table */
.media-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-small);
}

.media-table th,
.media-table td {
  text-align: left;
  vertical-align: top;
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  border-top: 1px solid var(--border-subtle);
}

.media-table thead th {
  font-size: var(--text-caption);
  font-weight: 600;
  color: var(--text-muted);
  border-top: none;
  padding-top: 0;
}

.media-table tbody th {
  font-weight: 600;
  white-space: nowrap;
  width: 8em;
}

.media-table td {
  color: var(--text-primary);
}

.media-note {
  color: var(--text-secondary) !important;
  width: 36%;
}

.media-footnote {
  margin-top: var(--space-4);
  font-size: var(--text-small);
  color: var(--text-muted);
}

.credit {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
  font-size: var(--text-caption);
  color: var(--text-muted);
}

.credit a {
  color: inherit;
  text-decoration: underline;
}

/* Requirements */
.specs {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-12);
  align-items: start;
}

.specs .section-lead {
  margin-bottom: var(--space-6);
}

@media (max-width: 960px) {
  .hero,
  .showcase,
  .specs {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-10);
  }

  .hero {
    padding-top: var(--space-12);
    padding-bottom: var(--space-12);
  }

  .feature-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .showcase-reverse .showcase-copy {
    order: 0;
  }
}

@media (max-width: 640px) {
  .section,
  .band {
    padding-top: var(--space-12);
    padding-bottom: var(--space-12);
  }

  .media-table thead {
    display: none;
  }

  .media-table tr {
    display: grid;
    padding: var(--space-4) 0;
    border-top: 1px solid var(--border-subtle);
  }

  .media-table th,
  .media-table td {
    border: none;
    padding: 0;
    width: auto !important;
  }

  .media-table tbody th {
    margin-bottom: var(--space-1);
  }

  .spec {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-1);
  }
}
</style>
