<script setup lang="ts">
import { computed } from 'vue'
import { useLocale, type Locale } from '@/i18n'
import AppScreenshot from '@/components/AppScreenshot.vue'

const RELEASES_URL = 'https://github.com/xm-i/MediaDeck/releases'

interface Feature {
  id: string
  title: string
  body: string
  /** 本文中に等幅で示す入力例（任意） */
  example?: string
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
  mainImageAlt: string
  featuresTitle: string
  featuresLead: string
  features: Feature[]
  mapTitle: string
  mapLead: string
  mapPoints: string[]
  mapImageAlt: string
  viewModesTitle: string
  viewModes: Spec[]
  mediaTitle: string
  mediaLead: string
  mediaHead: { kind: string; formats: string; note: string }
  media: MediaRow[]
  specsTitle: string
  specsLead: string
  specs: Spec[]
}

const messages: Record<Locale, HomeMessages> = {
  ja: {
    heroTitle: '数万件の写真と動画を、タグと条件ですぐに探せる。',
    heroLead:
      'MediaDeck は Windows 用のメディア管理アプリです。画像・RAW・動画・PDF・アーカイブをひとつのライブラリで扱い、読み込み中も操作を止めずに一覧・検索・タグ付けができます。',
    heroMeta: 'Windows 10 (1809) 以降・無料・オープンソース (GNU GPL v3.0)',
    download: 'ダウンロード',
    readDocs: 'ドキュメントを読む',
    mainImageAlt:
      'MediaDeck のメイン画面。左にフォルダツリー、中央にサムネイル一覧、右に詳細ペイン。',
    featuresTitle: '主な機能',
    featuresLead: '大きなコレクションを前提にした検索と整理の機能です。',
    features: [
      {
        id: 'search',
        title: 'トークン型の検索',
        body: '入力に合わせてタグ・フォルダ・アルバム・住所を候補表示します。prop. で始めると、解像度・評価・ファイルサイズ・日時・メディア種別の比較条件を組み合わせて絞り込めます。',
        example: 'prop.Width >= 3840   prop.Rate >= 4',
      },
      {
        id: 'tags',
        title: 'タグのカテゴリ・読み仮名・別名',
        body: 'タグごとにカテゴリ・読み仮名・自動変換のローマ字・別名（エイリアス）を登録できます。表記ゆれがあっても同じタグで検索でき、詳細ペインからすぐに付けられます。',
      },
      {
        id: 'repository',
        title: 'フォルダとアルバム',
        body: 'OS のフォルダ構成をそのまま辿るフォルダ表示（サブフォルダを含めるか切り替え可）と、右クリックで追加して「/」区切りで階層化できる仮想アルバムを使い分けられます。',
      },
      {
        id: 'tabs',
        title: 'マルチタブ・マルチウィンドウ',
        body: 'ブラウザのように複数のタブや別ウィンドウを開き、並行して整理作業ができます。ペインは個別にサイズを変えられます。',
      },
      {
        id: 'duplicates',
        title: '重複ファイルの検出',
        body: 'ファイル名が違っていても中身が同じファイルを検出し、空き容量の確保を助けます。動画は好きなシーンを選んでサムネイルにできます。',
      },
      {
        id: 'sync',
        title: '外部での変更の検出',
        body: 'エクスプローラーなどでの移動・名前変更・削除を検出してタイトルバーに通知します。専用ウィンドウで内容を確認し、個別または一括でライブラリに反映できます。',
      },
    ],
    mapTitle: '撮影した場所から写真を見返す',
    mapLead: 'EXIF の GPS 情報を自動で読み取り、撮影地点ごとに地図上へ並べます。',
    mapPoints: [
      '緯度・経度を自動で抽出してライブラリに保存',
      '近い地点は縮尺に応じてまとめて表示',
      '住所・地名のトークンで検索・絞り込み',
    ],
    mapImageAlt: 'MediaDeck のマップ表示。撮影地点に写真のサムネイルが並んでいる。',
    viewModesTitle: '4つの表示モード',
    viewModes: [
      { label: 'グリッド', value: 'サイズを変えられるサムネイル一覧' },
      { label: 'リスト', value: '解像度・サイズ・日時・評価などの列を選べる表' },
      { label: '詳細', value: '選択中のファイルを大きく確認' },
      { label: 'マップ', value: '撮影地点を地図上に表示' },
    ],
    mediaTitle: '対応しているファイル',
    mediaLead: '普段使うファイルをひとつのライブラリで扱えます。',
    mediaHead: { kind: '種類', formats: '形式', note: '補足' },
    media: [
      {
        kind: '画像',
        formats: 'JPEG, PNG, GIF, BMP, TIFF, HEIF, PSD, RAW (RAF), ICO, PCX, Netpbm',
        note: 'EXIF などの撮影情報を自動で読み取ります',
      },
      {
        kind: '動画',
        formats: 'MP4, MKV, AVI, MOV ほか',
        note: '好きなシーンをサムネイルに設定できます',
      },
      { kind: 'PDF', formats: 'PDF', note: '複数ページの PDF もプレビューできます' },
      {
        kind: 'アーカイブ',
        formats: 'ZIP',
        note: '展開せずに、中の画像をサムネイルにして管理できます',
      },
    ],
    specsTitle: '動作環境',
    specsLead: 'インストール方法と使い方はドキュメントにまとめています。',
    specs: [
      { label: '対応 OS', value: 'Windows 10 (1809) 以降 / Windows 11' },
      { label: '表示言語', value: '日本語 / 英語（アプリ内で切り替え、または OS に追従）' },
      { label: 'ライセンス', value: '無料・オープンソース (GNU GPL v3.0)' },
    ],
  },
  en: {
    heroTitle: 'Find any photo or video in a library of tens of thousands.',
    heroLead:
      'MediaDeck is a media manager for Windows. Keep images, RAW photos, videos, PDFs, and archives in one library, and browse, search, and tag without waiting for loading to finish.',
    heroMeta: 'Windows 10 (1809) or later · Free · Open source (GNU GPL v3.0)',
    download: 'Download',
    readDocs: 'Read the docs',
    mainImageAlt:
      'MediaDeck main window: folder tree on the left, thumbnail grid in the middle, detail pane on the right.',
    featuresTitle: 'Features',
    featuresLead: 'Search and organization built for large collections.',
    features: [
      {
        id: 'search',
        title: 'Token search',
        body: 'Suggests tags, folders, albums, and addresses as you type. Start with prop. to combine comparisons on resolution, rating, file size, dates, and media type.',
        example: 'prop.Width >= 3840   prop.Rate >= 4',
      },
      {
        id: 'tags',
        title: 'Tag categories, readings, and aliases',
        body: 'Give each tag a category, a phonetic reading, auto-converted Romaji, and aliases, so spelling variations still find the same tag. Add tags straight from the detail pane.',
      },
      {
        id: 'repository',
        title: 'Folders and albums',
        body: 'Browse folders exactly as they are on disk (with or without subfolders), or build virtual albums from the right-click menu and nest them with "/".',
      },
      {
        id: 'tabs',
        title: 'Tabs and multiple windows',
        body: 'Open several tabs or separate windows, like a browser, and organize in parallel. Every pane can be resized.',
      },
      {
        id: 'duplicates',
        title: 'Duplicate detection',
        body: 'Finds files with identical content even when their names differ, to help free up space. Pick any frame of a video as its thumbnail.',
      },
      {
        id: 'sync',
        title: 'External change detection',
        body: 'Detects moves, renames, and deletions made in File Explorer and shows them in the title bar. Review them in a dedicated window and apply them one by one or all at once.',
      },
    ],
    mapTitle: 'Revisit photos by where you took them',
    mapLead: 'GPS data in EXIF is read automatically and photos are placed on a map by location.',
    mapPoints: [
      'Latitude and longitude are extracted and stored in the library',
      'Nearby spots are grouped depending on the zoom level',
      'Search and filter with address and place-name tokens',
    ],
    mapImageAlt: 'MediaDeck map view with photo thumbnails placed at their capture locations.',
    viewModesTitle: 'Four view modes',
    viewModes: [
      { label: 'Grid', value: 'Resizable thumbnail grid' },
      {
        label: 'List',
        value: 'Table with selectable columns such as resolution, size, date, and rating',
      },
      { label: 'Detail', value: 'Large preview of the selected file' },
      { label: 'Map', value: 'Capture locations on a map' },
    ],
    mediaTitle: 'Supported files',
    mediaLead: 'Everyday files, in one library.',
    mediaHead: { kind: 'Type', formats: 'Formats', note: 'Notes' },
    media: [
      {
        kind: 'Images',
        formats: 'JPEG, PNG, GIF, BMP, TIFF, HEIF, PSD, RAW (RAF), ICO, PCX, Netpbm',
        note: 'Capture data such as EXIF is read automatically',
      },
      {
        kind: 'Videos',
        formats: 'MP4, MKV, AVI, MOV, and more',
        note: 'Pick any frame as the thumbnail',
      },
      { kind: 'PDF', formats: 'PDF', note: 'Multi-page PDFs can be previewed' },
      {
        kind: 'Archives',
        formats: 'ZIP',
        note: 'Kept without extracting; an image inside becomes the thumbnail',
      },
    ],
    specsTitle: 'System requirements',
    specsLead: 'Installation and usage are covered in the documentation.',
    specs: [
      { label: 'OS', value: 'Windows 10 (1809) or later / Windows 11' },
      { label: 'Languages', value: 'Japanese / English (switch in the app, or follow the OS)' },
      { label: 'License', value: 'Free and open source (GNU GPL v3.0)' },
    ],
  },
}

const { locale } = useLocale()
const t = computed(() => messages[locale.value])
</script>

<template>
  <main class="home">
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title" class="hero-title">{{ t.heroTitle }}</h1>
        <p class="hero-lead">{{ t.heroLead }}</p>
        <div class="hero-actions">
          <a
            :href="RELEASES_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-lg"
          >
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
          </a>
          <router-link to="/docs" class="btn btn-secondary btn-lg">{{ t.readDocs }}</router-link>
        </div>
        <p class="hero-meta">{{ t.heroMeta }}</p>
      </div>
      <div class="hero-shot">
        <AppScreenshot
          name="home-main"
          :alt="t.mainImageAlt"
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
        <dl class="feature-list">
          <div v-for="item in t.features" :key="item.id" class="feature">
            <dt class="feature-title">{{ item.title }}</dt>
            <dd class="feature-body">
              <p>{{ item.body }}</p>
              <code v-if="item.example" class="feature-example">{{ item.example }}</code>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <section id="map" class="section container split" aria-labelledby="map-title">
      <div class="split-copy">
        <h2 id="map-title" class="section-title">{{ t.mapTitle }}</h2>
        <p class="section-lead">{{ t.mapLead }}</p>
        <ul class="plain-list">
          <li v-for="point in t.mapPoints" :key="point">{{ point }}</li>
        </ul>
        <h3 class="sub-title">{{ t.viewModesTitle }}</h3>
        <dl class="mode-list">
          <div v-for="mode in t.viewModes" :key="mode.label" class="mode">
            <dt>{{ mode.label }}</dt>
            <dd>{{ mode.value }}</dd>
          </div>
        </dl>
      </div>
      <div class="split-shot">
        <AppScreenshot
          name="home-map"
          :alt="t.mapImageAlt"
          class="window-shot"
          sizes="(max-width: 960px) 100vw, 680px"
        />
      </div>
    </section>

    <section id="media" class="band" aria-labelledby="media-title">
      <div class="container">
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
      </div>
    </section>

    <section id="requirements" class="section container specs" aria-labelledby="specs-title">
      <div class="specs-copy">
        <h2 id="specs-title" class="section-title">{{ t.specsTitle }}</h2>
        <p class="section-lead">{{ t.specsLead }}</p>
        <div class="hero-actions">
          <a
            :href="RELEASES_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-md"
          >
            {{ t.download }}
          </a>
          <router-link to="/docs" class="btn btn-secondary btn-md">{{ t.readDocs }}</router-link>
        </div>
      </div>
      <dl class="spec-list">
        <div v-for="spec in t.specs" :key="spec.label" class="spec">
          <dt>{{ spec.label }}</dt>
          <dd>{{ spec.value }}</dd>
        </div>
      </dl>
    </section>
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

/* Feature list: 罫線で区切った2列 */
.feature-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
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

.feature-body {
  color: var(--text-secondary);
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

/* Map: 左に説明、右に画面 */
.split {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-12);
  align-items: center;
}

.plain-list {
  margin-top: var(--space-5);
  padding-left: 1.25em;
  color: var(--text-secondary);
}

.plain-list li + li {
  margin-top: var(--space-1);
}

.mode-list,
.spec-list {
  display: grid;
}

.mode,
.spec {
  display: grid;
  grid-template-columns: 7em minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--border-subtle);
}

.mode dt,
.spec dt {
  font-weight: 600;
}

.mode dd,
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
  .split,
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

  .mode,
  .spec {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-1);
  }
}
</style>
