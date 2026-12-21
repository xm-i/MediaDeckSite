<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'
import { STORE_URL } from '@/links'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>はじめに</h1>
    <p>
      MediaDeck は、PC
      にある写真・動画・PDF・アーカイブを、フォルダを登録するだけでライブラリにまとめて検索・整理できる
      Windows
      向けのアプリです。ファイルは移動・コピー・アップロードされず、ライブラリ（データベースとサムネイル）も
      PC の中に保存されます。
    </p>

    <h2>動作環境</h2>
    <ul>
      <li>Windows 10 バージョン 1809 以降、または Windows 11</li>
      <li>x64 または ARM64</li>
      <li>
        表示言語:
        日本語、英語、簡体字中国語、繁体字中国語、韓国語、ドイツ語、スペイン語、フランス語、ポルトガル語（ブラジル）、ロシア語、イタリア語
      </li>
    </ul>

    <h2>インストール</h2>
    <p>次のどちらかを選びます。機能は同じで、どちらもアプリの中で更新できます。</p>
    <ul>
      <li>
        <strong>Microsoft Store 版（おすすめ）</strong>:
        <a :href="STORE_URL" target="_blank" rel="noopener noreferrer">Microsoft Store</a>
        からインストールします。
      </li>
      <li>
        <strong>ポータブル版</strong>:
        <router-link to="/download">ダウンロード</router-link>
        ページから zip をダウンロードし、好きな場所に展開して <code>MediaDeck.exe</code>
        を起動します。初回は SmartScreen の警告が出ることがあります（「詳細情報」→「実行」）。
      </li>
    </ul>

    <h2>最初にフォルダを登録する</h2>
    <ol>
      <li>
        タイトルバー右の <strong>Menu</strong> から <strong>フォルダ管理</strong> を開きます。
      </li>
      <li><strong>追加</strong> を押して、写真や動画が入っているフォルダを選びます。</li>
      <li>
        スキャンがバックグラウンドで始まります。進み具合はステータスバーの「バックグラウンドタスク」で確認でき、登録が終わったものから一覧に表示されます。
      </li>
    </ol>
    <p>
      フォルダを登録したら、検索欄に条件を入れて探したり、詳細ペインでタグを付けたりできます。続きは
      <router-link to="/docs/basic-operations">画面と基本操作</router-link> を参照してください。
    </p>

    <DocFigure
      name="docs-folder-manager"
      alt="フォルダ管理ウィンドウ。登録フォルダの一覧とフォルダ設定"
      todo="フォルダ管理: フォルダを 2〜3 件登録し 1 件を選択（右にフォルダ設定・スキャン状況）"
      aspect="5 / 3"
      :markers="[
        { x: 10.5, y: 95 },
        { x: 25.5, y: 95 },
        { x: 50.5, y: 13 },
      ]"
      :items="[
        '追加',
        'すべてスキャン',
        'フォルダ設定（サブフォルダをグループ化・起動時に自動でスキャンする）',
      ]"
    />

    <h2>対応ファイル</h2>
    <table>
      <thead>
        <tr>
          <th>種類</th>
          <th>形式</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>画像</strong></td>
          <td>JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (RAF), ICO, PCX, Netpbm など</td>
        </tr>
        <tr>
          <td><strong>動画</strong></td>
          <td>MP4, MKV, AVI, MOV, WebM, WMV など、FFmpeg で読める形式</td>
        </tr>
        <tr>
          <td><strong>PDF</strong></td>
          <td>ページのプレビューとサムネイル</td>
        </tr>
        <tr>
          <td><strong>アーカイブ</strong></td>
          <td>ZIP, 7z, RAR（中の画像をサムネイルにし、詳細ビューアでページをめくれます）</td>
        </tr>
      </tbody>
    </table>
    <div class="note">
      <p>
        7z と RAR
        は、新しくインストールした場合だけ最初から対象になります。以前の版から使っている場合や、既定の画像拡張子（JPEG・PNG・GIF・BMP・TIFF・HEIF/HEIC）以外の形式（WebP・PSD・RAW
        など）を読み込みたい場合は、設定の <strong>スキャン</strong> &gt;
        <strong>対象拡張子</strong> に該当する拡張子を追加してください。
      </p>
    </div>

    <h2>ライブラリの保存場所</h2>
    <p>
      設定・状態・サムネイル・データベースの保存先は、設定の <strong>環境</strong> &gt;
      <strong>データ</strong> にある
      <strong>データフォルダを開く</strong> で開けます（ポータブル版の既定は
      <code>%AppData%\MediaDeck</code>、Microsoft Store 版は Store
      アプリ用のデータフォルダに保存されます）。
    </p>
    <p>
      ポータブル版で別の場所に置きたい場合は、起動時に
      <code>--base</code> でフォルダを指定します（<code>--base=&lt;パス&gt;</code> と
      <code>/base:&lt;パス&gt;</code> も使えます）。
    </p>
    <p><code>MediaDeck.exe --base C:\MediaDeckData</code></p>
  </div>

  <div v-else>
    <h1>Getting started</h1>
    <p>
      MediaDeck is a Windows app that turns the folders of photos, videos, PDFs, and archives on
      your PC into a library you can search and organize. Your files are never moved, copied, or
      uploaded, and the library (database and thumbnails) stays on your PC.
    </p>

    <h2>Requirements</h2>
    <ul>
      <li>Windows 10 version 1809 or later, or Windows 11</li>
      <li>x64 or ARM64</li>
      <li>
        Display languages: English, Japanese, Simplified Chinese, Traditional Chinese, Korean,
        German, Spanish, French, Brazilian Portuguese, Russian, and Italian
      </li>
    </ul>

    <h2>Install</h2>
    <p>Choose either one. Both have the same features and update themselves in the app.</p>
    <ul>
      <li>
        <strong>Microsoft Store (recommended)</strong>: install it from the
        <a :href="STORE_URL" target="_blank" rel="noopener noreferrer">Microsoft Store</a>.
      </li>
      <li>
        <strong>Portable</strong>: download the zip from the
        <router-link to="/download">Download</router-link> page, extract it anywhere, and run
        <code>MediaDeck.exe</code>. SmartScreen may warn you the first time (select "More info",
        then "Run anyway").
      </li>
    </ul>

    <h2>Add your folders</h2>
    <ol>
      <li>
        Open <strong>Menu</strong> at the right of the title bar and choose
        <strong>Folder Manager</strong>.
      </li>
      <li>Select <strong>Add</strong> and choose a folder with your photos or videos.</li>
      <li>
        Scanning starts in the background. "Background tasks" in the status bar shows the progress,
        and files appear in the list as soon as they are added.
      </li>
    </ol>
    <p>
      Once your folders are added, search from the search bar or add tags in the detail pane. Read
      <router-link to="/docs/basic-operations">The main window</router-link> next.
    </p>

    <DocFigure
      name="docs-folder-manager"
      alt="Folder Manager window with the list of library folders and folder settings"
      aspect="5 / 3"
      :markers="[
        { x: 10.5, y: 95 },
        { x: 25.5, y: 95 },
        { x: 50.5, y: 13 },
      ]"
      :items="[
        'Add',
        'Scan all',
        'Folder settings (Group subfolders, Scan automatically on startup)',
      ]"
    />

    <h2>Supported files</h2>
    <table>
      <thead>
        <tr>
          <th>Type</th>
          <th>Formats</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Images</strong></td>
          <td>
            JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (RAF), ICO, PCX, Netpbm, and more
          </td>
        </tr>
        <tr>
          <td><strong>Videos</strong></td>
          <td>MP4, MKV, AVI, MOV, WebM, WMV, and other formats FFmpeg can read</td>
        </tr>
        <tr>
          <td><strong>PDF</strong></td>
          <td>Page previews and thumbnails</td>
        </tr>
        <tr>
          <td><strong>Archives</strong></td>
          <td>
            ZIP, 7z, RAR (an image inside is used as the thumbnail, and you can turn the pages in
            the detail viewer)
          </td>
        </tr>
      </tbody>
    </table>
    <div class="note">
      <p>
        7z and RAR are included by default for new installs only. If you have used an earlier
        version, or want to scan image formats not included by default (JPEG, PNG, GIF, BMP, TIFF,
        HEIF/HEIC — for example WebP, PSD, or RAW), add their extensions in Settings under
        <strong>Scan</strong> &gt; <strong>File extensions to scan</strong>.
      </p>
    </div>

    <h2>Where your library is stored</h2>
    <p>
      Open the folder where settings, state files, thumbnails, and the database are stored with
      <strong>Open data folder</strong> in Settings under <strong>Environment</strong> &gt;
      <strong>Data</strong> (the portable version uses <code>%AppData%\MediaDeck</code> by default;
      the Microsoft Store version stores them in its Store app data folder).
    </p>
    <p>
      With the portable version, start MediaDeck with <code>--base</code> and a folder to keep the
      library somewhere else (<code>--base=&lt;path&gt;</code> and <code>/base:&lt;path&gt;</code>
      also work).
    </p>
    <p><code>MediaDeck.exe --base C:\MediaDeckData</code></p>
  </div>
</template>
