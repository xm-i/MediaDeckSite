<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>ツール</h1>

    <h2>重複ファイル検出</h2>
    <p>
      <strong>Menu</strong> &gt; <strong>重複ファイル検出</strong>
      で、名前が違っても中身が同じファイルを探します。
    </p>
    <ol>
      <li>
        <strong>比較方法</strong> を選びます。<strong>先頭 1MB（高速）</strong>
        は速い代わりに、まれに別のファイルを同じと判定することがあります。<strong
          >ファイル全体（正確）</strong
        >
        は確実です。
      </li>
      <li><strong>検出開始</strong> を押すと、重複グループと、重複分の容量が表示されます。</li>
      <li>残さないファイルはその場でごみ箱へ移動できます。</li>
    </ol>
    <p>
      比較に使うハッシュはバックグラウンドで計算します。まだ計算していないファイルは対象になりません。
    </p>

    <DocFigure
      name="docs-duplicates"
      alt="重複ファイル検出ウィンドウ。同じ内容のファイルがグループで並んでいる"
      todo="重複ファイル検出: 検出後、重複グループ 2〜3 個（名前の違う同一ファイル）"
    />

    <h2>ファイルの同期確認</h2>
    <p>
      エクスプローラーなど MediaDeck
      の外でファイルが移動・名前変更・削除・追加されると、タイトルバーに
      <strong>ファイル変更（N 件）</strong> が出ます。押すと <strong>ファイルの同期確認</strong>
      が開きます。
    </p>
    <ul>
      <li>
        <strong>表示フィルター</strong> で、すべて・移動・削除・名前変更・追加を切り替えます。
      </li>
      <li>
        項目ごとに <strong>反映</strong>（ライブラリを変更に合わせる）か
        <strong>無視</strong> を選びます。<strong>表示中の項目をすべて反映</strong> /
        <strong>表示中の項目をすべて無視</strong> でまとめて処理できます。
      </li>
      <li>移動や名前変更を反映すると、タグや評価はそのまま引き継がれます。</li>
    </ul>

    <DocFigure
      name="docs-file-sync"
      alt="ファイルの同期確認ウィンドウ。追加・移動・名前変更されたファイルの一覧"
      todo="ファイルの同期確認: 移動・名前変更・削除が数件ずつ"
    />

    <h2>サムネイルを選ぶ</h2>
    <p>
      ファイルを 1 つ右クリックして <strong>サムネイルを再生成...</strong> を選ぶと、<strong
        >サムネイル選択</strong
      >
      が開きます。
    </p>
    <ul>
      <li>
        動画: 好きな場面まで動かして <strong>再生成</strong>（<kbd>,</kbd> <kbd>.</kbd> で 1
        コマ、<kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> で 1 秒）
      </li>
      <li>PDF: ページ番号を指定</li>
      <li>アーカイブ: 中の画像を選ぶ</li>
      <li>フォルダグループ: 中のアイテムを選ぶ</li>
      <li>どの種類でも <strong>別の画像を参照...</strong> で好きな画像を使えます</li>
    </ul>
    <p>新しいサムネイルを確認したら <strong>保存</strong> を押します。</p>

    <DocFigure
      name="docs-thumbnail-picker"
      alt="サムネイル選択ウィンドウ。動画のプレビューと新旧のサムネイル"
      todo="動画のサムネイル選択（動画プレビュー、現在のサムネイルと新しいサムネイル）"
      aspect="7 / 6"
    />

    <h2>サムネイル一括再生成</h2>
    <p>
      複数のファイルを選んで <strong>サムネイルを再生成...</strong> を選ぶと、<strong
        >サムネイル一括再生成</strong
      >
      が開きます。
    </p>
    <ul>
      <li>メディアタイプごとに、動画の位置や PDF のページなどの作り方を設定します。</li>
      <li>
        <strong>今のサムネイルと同じ方法で作り直す</strong>:
        今のサムネイルと同じ場面・ページ・画像で作り直します（サイズの設定を変えたときなど）。
      </li>
      <li>
        <strong>読み込みエラーのファイルも再試行する</strong>:
        以前読み込めなかったファイルも作り直します。
      </li>
    </ul>

    <DocFigure
      name="docs-bulk-thumbnail-picker"
      alt="サムネイル一括再生成ウィンドウ。左に対象のファイル、右にメディアタイプごとの設定"
      todo="サムネイル一括再生成: 動画とアーカイブを選んで開いた状態"
      aspect="5 / 3"
    />

    <h2>統計</h2>
    <p><strong>Menu</strong> &gt; <strong>統計</strong> で、ライブラリの内訳を見られます。</p>
    <ul>
      <li><strong>整理状況</strong>: タグなし・評価なし・見つからないファイルの件数</li>
      <li><strong>メディアタイプ別の件数と容量</strong></li>
      <li><strong>撮影年別の件数</strong>（撮影日時なしの件数も末尾に表示されます）</li>
      <li><strong>タグの使用回数（上位 30）</strong></li>
    </ul>
    <p>
      項目をクリックすると、メインウィンドウの今のタブの検索条件がその条件に置き換わります（「撮影日時なし」はクリックできません）。たとえば「タグなし」を押せば、タグを付けていないファイルの一覧になります。
    </p>

    <DocFigure
      name="docs-statistics"
      alt="統計ウィンドウ。整理状況、メディアタイプ別、撮影年別、タグの使用回数"
      todo="統計ウィンドウ全体"
      aspect="7 / 8"
    />

    <h2>バックグラウンドタスクとログ</h2>
    <ul>
      <li>
        ステータスバーの <strong>バックグラウンドタスク</strong>
        で、ファイルの登録・メタデータの更新・ハッシュの計算などの進み具合を確認できます。
      </li>
      <li>
        エラーが記録されると、ステータスバーに件数が表示されます。押すと
        <strong>ログコンソール</strong> が開きます（<strong>Menu</strong> &gt;
        <strong>ヘルプ</strong> からも開けます）。
      </li>
    </ul>
  </div>

  <div v-else>
    <h1>Tools</h1>

    <h2>Duplicate File Finder</h2>
    <p>
      <strong>Menu</strong> &gt; <strong>Duplicate File Finder</strong> finds files with identical
      content, even when their names differ.
    </p>
    <ol>
      <li>
        Choose how to <strong>Compare by</strong>. <strong>First 1 MB (fast)</strong> is quicker but
        may occasionally treat different files as the same.
        <strong>Whole file (accurate)</strong> is exact.
      </li>
      <li>
        Select <strong>Start detection</strong> to see the duplicate groups and how much space the
        duplicates take.
      </li>
      <li>Move the copies you don't need to the Recycle Bin right there.</li>
    </ol>
    <p>
      The hashes used for comparison are calculated in the background. Files whose hash has not been
      calculated yet are not included.
    </p>

    <DocFigure
      name="docs-duplicates"
      alt="The Duplicate File Finder listing groups of identical files"
    />

    <h2>Review file changes</h2>
    <p>
      When files are moved, renamed, deleted, or added outside MediaDeck (for example in File
      Explorer), <strong>File changes (N)</strong> appears in the title bar. Select it to open
      <strong>Review file changes</strong>.
    </p>
    <ul>
      <li>Use <strong>Show</strong> to switch between all, moved, deleted, renamed, and added.</li>
      <li>
        For each item, choose <strong>Apply</strong> (update the library to match) or
        <strong>Ignore</strong>. <strong>Apply all shown</strong> and
        <strong>Ignore all shown</strong> handle them together.
      </li>
      <li>When you apply a move or rename, tags and ratings are kept.</li>
    </ul>

    <DocFigure
      name="docs-file-sync"
      alt="The Review file changes window listing added, moved, and renamed files"
    />

    <h2>Choosing a thumbnail</h2>
    <p>
      Right-click one file and choose <strong>Regenerate thumbnail</strong> to open
      <strong>Select thumbnail</strong>.
    </p>
    <ul>
      <li>
        Videos: seek to a frame and select <strong>Regenerate</strong> (<kbd>,</kbd>
        <kbd>.</kbd> move one frame, <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> one second)
      </li>
      <li>PDFs: enter a page number</li>
      <li>Archives: choose an image inside</li>
      <li>Folder groups: choose an item inside</li>
      <li>For any type, <strong>Browse for image...</strong> lets you use any image</li>
    </ul>
    <p>Check the new thumbnail, then select <strong>Save</strong>.</p>

    <DocFigure
      name="docs-thumbnail-picker"
      alt="The Select thumbnail window with a video preview and the current and new thumbnails"
      aspect="7 / 6"
    />

    <h2>Regenerating thumbnails in bulk</h2>
    <p>
      Select several files and choose <strong>Regenerate thumbnail</strong> to open
      <strong>Regenerate thumbnails</strong>.
    </p>
    <ul>
      <li>
        Set how thumbnails are made for each media type, such as the video position or PDF page.
      </li>
      <li>
        <strong>Recreate the same way as the current thumbnails</strong>: uses the same frame, page,
        or image as each current thumbnail (useful after changing the thumbnail size).
      </li>
      <li>
        <strong>Retry files with read errors</strong>: also tries files that could not be read
        before.
      </li>
    </ul>

    <DocFigure
      name="docs-bulk-thumbnail-picker"
      alt="The Regenerate thumbnails window: target files on the left, and settings by media type on the right"
      aspect="5 / 3"
    />

    <h2>Statistics</h2>
    <p><strong>Menu</strong> &gt; <strong>Statistics</strong> shows what is in your library.</p>
    <ul>
      <li>
        <strong>Items to organize</strong>: counts of files with no tags, no rating, and file not
        found
      </li>
      <li><strong>Count and size by type</strong></li>
      <li>
        <strong>Count by year taken</strong> (files with no date taken are also counted at the end)
      </li>
      <li><strong>Tag usage (top 30)</strong></li>
    </ul>
    <p>
      Select an item to replace the search in the current tab of the main window with it ("No date
      taken" cannot be clicked). For example, select "No tags" to list the files you have not tagged
      yet.
    </p>

    <DocFigure
      name="docs-statistics"
      alt="The Statistics window: items to organize, count by type, by year taken, and tag usage"
      aspect="7 / 8"
    />

    <h2>Background tasks and logs</h2>
    <ul>
      <li>
        <strong>Background tasks</strong> in the status bar shows the progress of adding files,
        updating metadata, calculating hashes, and more.
      </li>
      <li>
        When errors are logged, their count appears in the status bar. Select it to open the
        <strong>Log console</strong> (also in <strong>Menu</strong> &gt; <strong>Help</strong>).
      </li>
    </ul>
  </div>
</template>
