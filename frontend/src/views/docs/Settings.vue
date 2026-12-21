<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()

const placeholders: { name: string; ja: string; en: string }[] = [
  {
    name: '{path}',
    ja: 'ファイルのフルパス（自動でダブルクォーテーションで囲まれます）',
    en: 'Full file path (wrapped in double quotes automatically)',
  },
  {
    name: '{dir}',
    ja: '親フォルダのパス（自動でダブルクォーテーションで囲まれます）',
    en: 'Parent folder path (wrapped in double quotes automatically)',
  },
  {
    name: '{name}',
    ja: '拡張子を含むファイル名（例: photo.jpg）',
    en: 'File name with extension (e.g. photo.jpg)',
  },
  {
    name: '{namenoext}',
    ja: '拡張子を含まないファイル名（例: photo）',
    en: 'File name without extension (e.g. photo)',
  },
  {
    name: '{ext}',
    ja: '拡張子（ドットを含む。例: .jpg）',
    en: 'Extension, including the dot (e.g. .jpg)',
  },
  {
    name: '{seconds}',
    ja: '再生開始位置（秒。例: 83.5）※位置指定の引数だけ',
    en: 'Start position in seconds (e.g. 83.5) *Arguments with position only',
  },
  {
    name: '{ms}',
    ja: '再生開始位置（ミリ秒。例: 83500）※位置指定の引数だけ',
    en: 'Start position in milliseconds (e.g. 83500) *Arguments with position only',
  },
  {
    name: '{time}',
    ja: '再生開始位置（時:分:秒。例: 00:01:23.500）※位置指定の引数だけ',
    en: 'Start position as hours:minutes:seconds (e.g. 00:01:23.500) *Arguments with position only',
  },
  {
    name: '{page}',
    ja: '開始ページ（1 から数える。例: 12）※位置指定の引数だけ',
    en: 'Start page, counting from 1 (e.g. 12) *Arguments with position only',
  },
]
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>設定</h1>
    <p>
      <strong>Menu</strong> &gt; <strong>設定 / Settings</strong>
      で開きます。表示言語が分からなくても見つけられるよう、言語の設定までの項目には英語を併記しています。変更はすぐに保存されます。
    </p>

    <h2>環境</h2>
    <DocFigure
      name="docs-settings"
      alt="設定ウィンドウの環境ページ。テーマ、アクセント色、背景効果"
      todo="設定ウィンドウ「環境」ページ（左にページの一覧）"
      aspect="7 / 6"
    />
    <ul>
      <li><strong>テーマ</strong>: Windows の設定に従う・ライトテーマ・ダークテーマ</li>
      <li>
        <strong>アクセント色</strong>: Windows
        の設定に従う・ミュートブルー・スレート・セージティール・ソフトインディゴ。選択状態や強調ボタンの色です
      </li>
      <li><strong>背景効果</strong>: ウィンドウ背景の透過効果（Mica・Acrylic）</li>
      <li>
        <strong>データフォルダを開く</strong>: 設定やデータベースが保存されているフォルダを開きます
      </li>
      <li>
        <strong>新しいバージョンを自動で確認する</strong>: 起動時と、起動中は 6
        時間ごとに確認し、新しい版があれば通知とタイトルバーのボタンでお知らせします。更新はアプリの中から行えます
      </li>
    </ul>

    <h2>UI</h2>
    <ul>
      <li>
        <strong>タブに閉じるボタンを表示する</strong>: オフにすると誤ってタブを閉じるのを防げます
      </li>
      <li>
        <strong>並べ替え</strong>・<strong>グループ化</strong>・<strong>フィルター</strong>
        <strong>をツールバーに表示</strong>: オフにした項目は左ペインに表示します
      </li>
    </ul>

    <h2>言語 / Language</h2>
    <p>
      <strong>表示言語 / Display language</strong> で、システムの既定か 11
      言語から選びます。アプリを再起動すると切り替わります。
    </p>

    <h2>スキャン</h2>
    <p>
      <strong>対象拡張子</strong>
      で、スキャンするファイルの拡張子とメディアタイプを管理します。<strong>拡張子を追加</strong>
      で拡張子（例: <code>.mp4</code>）とメディアタイプを指定して追加します。
    </p>

    <h2>サムネイル</h2>
    <ul>
      <li><strong>小さいサムネイル作成サイズ (px)</strong>: 一覧で使うサムネイルの長辺</li>
      <li>
        <strong>大きいサムネイルを作成する（画像以外）</strong>:
        動画・PDF・アーカイブなどの拡大表示用に高解像度のサムネイルも作ります（画像は元のファイルを使います）
      </li>
      <li><strong>大きいサムネイル作成サイズ (px)</strong></li>
    </ul>
    <p>
      変更はこれから作るサムネイルに使われます。作成済みのものは
      <router-link to="/docs/tools">サムネイル一括再生成</router-link> で作り直せます。
    </p>

    <h2>検索</h2>
    <ul>
      <li><strong>初期読み込み件数</strong>: 最初に表示する件数</li>
      <li><strong>増分読み込み件数</strong>: そのあと追加で表示する件数</li>
      <li><strong>最大読み込み件数</strong>: 表示する最大数</li>
    </ul>

    <h2>外部プログラム</h2>
    <p>
      <strong>プログラムを追加</strong>
      で、メディアタイプごとにファイルを開くアプリを登録します（例: 動画を VLC で開く）。
    </p>
    <ul>
      <li><strong>ツール名</strong>・<strong>パス</strong>: 表示名と実行ファイル</li>
      <li><strong>引数</strong>: 空欄なら <code>"{path}"</code> を渡します</li>
      <li>
        <strong>位置指定の引数</strong>:
        「サムネイルの位置から開く」「サムネイルのページから開く」で使う引数
      </li>
      <li>
        <strong>既定</strong>: オンにすると、そのメディアタイプを開くときにこのアプリを使います
      </li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>プレースホルダー</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="placeholder in placeholders" :key="placeholder.name">
          <td>
            <code>{{ placeholder.name }}</code>
          </td>
          <td>{{ placeholder.ja }}</td>
        </tr>
      </tbody>
    </table>

    <h2>データの保存場所を変える</h2>
    <p>
      設定・状態・サムネイル・データベースの保存先は、設定の <strong>環境</strong> &gt;
      <strong>データ</strong> の
      <strong>データフォルダを開く</strong> で開けます（ポータブル版の既定は
      <code>%AppData%\MediaDeck</code>、Microsoft Store 版は Store
      アプリ用のデータフォルダに保存されます）。ポータブル版で別のフォルダに置くには
      <code>--base</code> を付けて起動します。
    </p>
    <p><code>MediaDeck.exe --base C:\MediaDeckData</code></p>
  </div>

  <div v-else>
    <h1>Settings</h1>
    <p>
      Open it from <strong>Menu</strong> &gt; <strong>Settings</strong>. Changes are saved right
      away.
    </p>

    <h2>Environment</h2>
    <DocFigure
      name="docs-settings"
      alt="The Environment page of the Settings window: theme, accent color, and background effect"
      aspect="7 / 6"
    />
    <ul>
      <li><strong>Theme</strong>: Use system setting, Light, or Dark</li>
      <li>
        <strong>Accent color</strong>: Use Windows setting, Muted blue, Slate, Sage teal, or Soft
        indigo. Used for selections and primary buttons
      </li>
      <li>
        <strong>Background effect</strong>: the transparency effect of windows (Mica or Acrylic)
      </li>
      <li>
        <strong>Open data folder</strong>: opens the folder where settings and the database are
        stored
      </li>
      <li>
        <strong>Check for updates automatically</strong>: checks at startup and every 6 hours while
        running, and tells you with a notification and a title bar button. You can update from
        inside the app
      </li>
    </ul>

    <h2>UI</h2>
    <ul>
      <li>
        <strong>Show close button on tabs</strong>: turn it off to avoid closing tabs by accident
      </li>
      <li>
        <strong>Show sorting / grouping / filters in the toolbar</strong>: items turned off appear
        in the left pane
      </li>
    </ul>

    <h2>Language</h2>
    <p>
      Choose the system default or one of 11 languages in <strong>Display language</strong>. The
      change takes effect after restarting the app.
    </p>

    <h2>Scan</h2>
    <p>
      <strong>File extensions to scan</strong> lists the extensions and media types MediaDeck scans.
      Use <strong>Add extension</strong> to add an extension (for example <code>.mp4</code>) with
      its media type.
    </p>

    <h2>Thumbnails</h2>
    <ul>
      <li><strong>Small thumbnail size (px)</strong>: the long side of thumbnails in lists</li>
      <li>
        <strong>Create large thumbnails (non-image media)</strong>: also creates high-resolution
        thumbnails for videos, PDFs, archives, and more (images always use the original file)
      </li>
      <li><strong>Large thumbnail size (px)</strong></li>
    </ul>
    <p>
      Changes apply to thumbnails created from now on. Recreate existing ones with
      <router-link to="/docs/tools">Regenerate thumbnails</router-link>.
    </p>

    <h2>Search</h2>
    <ul>
      <li><strong>Initial load count</strong>: how many items are shown first</li>
      <li><strong>Incremental load count</strong>: how many are added each time after that</li>
      <li><strong>Maximum load count</strong>: the most items shown</li>
    </ul>

    <h2>External programs</h2>
    <p>
      Use <strong>Add program</strong> to register apps that open files of a media type (for
      example, open videos in VLC).
    </p>
    <ul>
      <li>
        <strong>Tool name</strong> and <strong>Path</strong>: the display name and the program
      </li>
      <li><strong>Arguments</strong>: if empty, <code>"{path}"</code> is passed</li>
      <li>
        <strong>Arguments with position</strong>: used by "from thumbnail position" and "from
        thumbnail page"
      </li>
      <li><strong>Default</strong>: when on, this app is used to open that media type</li>
    </ul>
    <table>
      <thead>
        <tr>
          <th>Placeholder</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="placeholder in placeholders" :key="placeholder.name">
          <td>
            <code>{{ placeholder.name }}</code>
          </td>
          <td>{{ placeholder.en }}</td>
        </tr>
      </tbody>
    </table>

    <h2>Changing where your library is stored</h2>
    <p>
      Open the folder where settings, state files, thumbnails, and the database are stored with
      <strong>Open data folder</strong> in Settings under <strong>Environment</strong> &gt;
      <strong>Data</strong> (the portable version uses <code>%AppData%\MediaDeck</code> by default;
      the Microsoft Store version stores them in its Store app data folder). With the portable
      version, start MediaDeck with <code>--base</code> to use another folder.
    </p>
    <p><code>MediaDeck.exe --base C:\MediaDeckData</code></p>
  </div>
</template>
