<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>詳細ビューア</h1>
    <p>
      ステータスバーで <strong>詳細</strong>
      に切り替えると、選択中のファイルを大きく表示します。下にはサムネイルの列（フィルムストリップ）が並びます。
    </p>

    <h2>基本の操作</h2>
    <DocFigure
      name="docs-detail-viewer"
      alt="詳細表示。大きなプレビューと下のフィルムストリップ"
      todo="詳細表示で写真を表示（下にフィルムストリップ、右上のスライドショーボタンが見える）"
      :markers="[
        { x: 30, y: 35 },
        { x: 41.4, y: 87.4 },
        { x: 74.8, y: 12.3 },
      ]"
      :items="['プレビュー', 'フィルムストリップ', 'スライドショー']"
    />
    <ul>
      <li><kbd>←</kbd> / <kbd>→</kbd> で前後のファイルに移ります。</li>
      <li>
        画像の上でマウスホイールを回すと拡大・縮小、フィルムストリップの上では前後のファイルに移ります。
      </li>
      <li>
        <kbd>F11</kbd> でプレビューだけの全画面にします（サイドバーや検索欄は隠れます）。<kbd
          >F11</kbd
        >
        か <kbd>Esc</kbd> で戻ります。
      </li>
    </ul>

    <h2>スライドショー</h2>
    <p>
      スライドショーのボタンか <kbd>F5</kbd>
      で、表示中のファイルから全画面のスライドショーを始めます。
    </p>
    <ul>
      <li>
        マウスを動かすと操作バーが出ます。切り替える間隔（秒）とランダムな順番を選べ、設定は次回も使われます。
      </li>
      <li><kbd>Space</kbd> で一時停止・再開、<kbd>Esc</kbd> で終了します。</li>
    </ul>

    <h2>動画</h2>
    <p>動画の下の操作バーには、よく使うボタンが並びます。</p>
    <table>
      <thead>
        <tr>
          <th>操作</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>再生 / 一時停止</strong></td>
          <td></td>
        </tr>
        <tr>
          <td><strong>10 秒戻す</strong> / <strong>10 秒進める</strong></td>
          <td><kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>Shift</kbd>+<kbd>→</kbd> では 5 秒</td>
        </tr>
        <tr>
          <td><strong>前のフレーム</strong> / <strong>次のフレーム</strong></td>
          <td><kbd>,</kbd> / <kbd>.</kbd></td>
        </tr>
        <tr>
          <td><strong>再生速度</strong>・<strong>ミュート</strong></td>
          <td>音量とミュートは次の動画にも引き継がれます</td>
        </tr>
      </tbody>
    </table>
    <p><strong>その他の操作</strong>（…）のメニューには次の項目があります。</p>
    <DocFigure
      name="docs-video-controls"
      alt="動画の操作バーと「その他の操作」メニュー"
      todo="詳細表示で動画を再生中、操作バーの「…」メニューを開いた状態（下側だけ横長に切り抜き）"
      aspect="16 / 7"
    />
    <ul>
      <li><strong>ループ再生</strong>、<strong>A-B リピート</strong>（A 地点・B 地点を設定）</li>
      <li><strong>音声トラック</strong>、<strong>字幕</strong> の切り替え</li>
      <li><strong>現在のフレームをサムネイルに設定</strong></li>
      <li><strong>静止画を保存</strong>（ピクチャ フォルダに保存します）</li>
    </ul>

    <h2>PDF とアーカイブ</h2>
    <ul>
      <li>
        ZIP・7z・RAR は中の画像をページとして表示します。<kbd>PageUp</kbd> /
        <kbd>PageDown</kbd> またはマウスホイールでページをめくります（<kbd>←</kbd> /
        <kbd>→</kbd> は前後のファイル）。
      </li>
      <li>
        右クリックの <strong>サムネイルのページから表示</strong>
        で、サムネイルに使われているページから開けます。
      </li>
    </ul>

    <h2>外部プログラムで開く</h2>
    <p>
      設定の <strong>外部プログラム</strong> に登録したアプリでも開けます。<strong
        >位置指定の引数</strong
      >
      を設定したアプリなら、<strong>外部プログラムでサムネイルの位置から開く</strong> /
      <strong>サムネイルのページから開く</strong>
      で、動画の再生位置や PDF・アーカイブのページを指定して開けます（<router-link
        to="/docs/settings"
        >設定</router-link
      >）。
    </p>
  </div>

  <div v-else>
    <h1>Detail viewer</h1>
    <p>
      Switch to <strong>Detail</strong> in the status bar to see the selected file large, with a
      strip of thumbnails (the filmstrip) below.
    </p>

    <h2>Basics</h2>
    <DocFigure
      name="docs-detail-viewer"
      alt="The detail view with a large preview and the filmstrip below"
      :markers="[
        { x: 30, y: 35 },
        { x: 41.4, y: 87.4 },
        { x: 74.8, y: 12.3 },
      ]"
      :items="['Preview', 'Filmstrip', 'Slideshow']"
    />
    <ul>
      <li>Press <kbd>←</kbd> / <kbd>→</kbd> for the previous or next file.</li>
      <li>
        Turn the mouse wheel over an image to zoom, or over the filmstrip to move between files.
      </li>
      <li>
        Press <kbd>F11</kbd> for a full screen preview (the sidebar and search bar are hidden).
        Press <kbd>F11</kbd> or <kbd>Esc</kbd> to exit.
      </li>
    </ul>

    <h2>Slideshow</h2>
    <p>
      Select the slideshow button or press <kbd>F5</kbd> to start a full screen slideshow from the
      current file.
    </p>
    <ul>
      <li>
        Move the mouse to show the control bar. Choose the interval (seconds) and random order; your
        choices are remembered.
      </li>
      <li>Press <kbd>Space</kbd> to pause or resume, and <kbd>Esc</kbd> to end it.</li>
    </ul>

    <h2>Videos</h2>
    <p>The control bar below a video has the most used buttons.</p>
    <table>
      <thead>
        <tr>
          <th>Control</th>
          <th>Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Play / Pause</strong></td>
          <td></td>
        </tr>
        <tr>
          <td><strong>Skip back 10 seconds</strong> / <strong>Skip forward 10 seconds</strong></td>
          <td><kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>Shift</kbd>+<kbd>→</kbd> skip 5 seconds</td>
        </tr>
        <tr>
          <td><strong>Previous frame</strong> / <strong>Next frame</strong></td>
          <td><kbd>,</kbd> / <kbd>.</kbd></td>
        </tr>
        <tr>
          <td><strong>Playback speed</strong>, <strong>Mute</strong></td>
          <td>Volume and mute carry over to the next video</td>
        </tr>
      </tbody>
    </table>
    <p><strong>More options</strong> (…) has:</p>
    <DocFigure
      name="docs-video-controls"
      alt="The video control bar and the More options menu"
      aspect="16 / 7"
    />
    <ul>
      <li>
        <strong>Loop</strong> and A-B repeat (<strong>Set point A</strong> /
        <strong>Set point B</strong>)
      </li>
      <li><strong>Audio track</strong> and <strong>Subtitles</strong></li>
      <li><strong>Set current frame as thumbnail</strong></li>
      <li><strong>Save still image</strong> (saved in your Pictures folder)</li>
    </ul>

    <h2>PDFs and archives</h2>
    <ul>
      <li>
        ZIP, 7z, and RAR archives show the images inside as pages. Turn them with
        <kbd>PageUp</kbd> / <kbd>PageDown</kbd> or the mouse wheel (<kbd>←</kbd> / <kbd>→</kbd>
        still move between files).
      </li>
      <li>
        <strong>Show from thumbnail page</strong> in the right-click menu opens a file at the page
        used for its thumbnail.
      </li>
    </ul>

    <h2>Opening files in other apps</h2>
    <p>
      You can also open files in apps registered under <strong>External programs</strong> in
      Settings. For apps with <strong>Arguments with position</strong>, use
      <strong>Open with external program from thumbnail position</strong> or
      <strong>from thumbnail page</strong> to open a video at a point in time, or a PDF or archive
      at a page (see <router-link to="/docs/settings">Settings</router-link>).
    </p>
  </div>
</template>
