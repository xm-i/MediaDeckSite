<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>画面と基本操作</h1>

    <h2>メイン画面の構成</h2>
    <DocFigure
      name="docs-main-window"
      alt="MediaDeck のメイン画面。左にフォルダの一覧、中央にサムネイルのグリッド、右に詳細ペイン"
      todo="メイン画面全体（グリッド表示、タブ 2〜3 個、左ペインはフォルダ、1 件選択して詳細ペインに情報とタグ）"
      :markers="[
        { x: 49.5, y: 3.3 },
        { x: 84.8, y: 2.6 },
        { x: 8, y: 45 },
        { x: 39, y: 7.6 },
        { x: 43.2, y: 47.8 },
        { x: 88, y: 7.6 },
        { x: 59, y: 96 },
      ]"
      :items="[
        'タブ',
        'Menu',
        '左ペイン（フォルダ・アルバム・タグ）',
        'ツールバー（検索欄・並べ替え・グループ化・フィルター）',
        'ビューア',
        '詳細ペイン',
        'ステータスバー（表示の切り替え・サムネイルの大きさ）',
      ]"
    />
    <table>
      <thead>
        <tr>
          <th>場所</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>タイトルバー</strong></td>
          <td>
            タブ、<strong>ファイル変更（N 件）</strong
            >・<strong>アップデート</strong>の通知（あるときだけ）、<strong>Menu</strong>
            ボタン
          </td>
        </tr>
        <tr>
          <td><strong>左ペイン</strong></td>
          <td>
            <strong>フォルダ</strong>・<strong>アルバム</strong>・<strong>タグ</strong>
            の一覧。選んだものが表示範囲になります
          </td>
        </tr>
        <tr>
          <td><strong>ツールバー</strong></td>
          <td>
            検索欄、<strong>並べ替え</strong>・<strong>グループ化</strong>・<strong
              >フィルター</strong
            >
          </td>
        </tr>
        <tr>
          <td><strong>ビューア</strong></td>
          <td>検索結果。グリッド・リスト・詳細・地図の 4 つの表示があります</td>
        </tr>
        <tr>
          <td><strong>詳細ペイン</strong></td>
          <td>選択中のファイルの情報、評価、説明、タグ</td>
        </tr>
        <tr>
          <td><strong>ステータスバー</strong></td>
          <td>
            件数と検索時間、表示の切り替え、サムネイルの大きさ、<strong>表示</strong>（サムネイルに重ねる情報）、バックグラウンドタスク
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      ペインの境目はドラッグして幅を変えられます。並べ替え・グループ化・フィルターは、設定の
      <strong>UI</strong> &gt; <strong>ツールバー</strong> でそれぞれ左ペインに移せます。
    </p>
    <p>
      <strong>Menu</strong> には、タグ管理・フォルダ管理・重複ファイル検出・統計・Web
      ビューア・設定・ヘルプ（MediaDeck
      について、ライセンス情報、フィードバックを送信、ログコンソール）・終了があります。
    </p>

    <h2>タブとウィンドウ</h2>
    <ul>
      <li>
        <kbd>Ctrl</kbd>+<kbd>T</kbd> で新しいタブ、<kbd>Ctrl</kbd>+<kbd>W</kbd>
        でタブを閉じます。新しいタブは、最後に使ったタブの状態を引き継ぎます。
      </li>
      <li>
        タブごとに検索条件・並べ替え・フィルター・グループ化・表示・ペインの幅・ツリーの開閉が保存され、次回の起動でも元に戻ります。
      </li>
      <li>
        タブを右クリックすると、<strong>タブの名前を変更</strong>・<strong>タブを新しいウィンドウに移動</strong>・<strong>タブを別のウィンドウに移動</strong>・<strong
          >タブを閉じる</strong
        >
        を選べます。
      </li>
      <li>
        タブが残っているウィンドウを閉じるときは、タブを別のウィンドウに移すか、移さずに閉じるかを選べます。
      </li>
      <li>
        誤ってタブを閉じないよう、設定の <strong>UI</strong> &gt;
        <strong>タブ</strong> で閉じるボタンを隠せます（右クリックメニューからは閉じられます）。
      </li>
    </ul>

    <h2>4 つの表示</h2>
    <p>ステータスバーのボタンで切り替えます。</p>
    <table>
      <thead>
        <tr>
          <th>表示</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>グリッド</strong></td>
          <td>
            サムネイルを並べます。ステータスバーで大きさを変え、<strong>表示</strong>
            でオーバーレイや詳細情報を重ねられます
          </td>
        </tr>
        <tr>
          <td><strong>リスト</strong></td>
          <td>ファイル名・解像度・サイズ・作成日時・評価の表</td>
        </tr>
        <tr>
          <td><strong>詳細</strong></td>
          <td>
            大きなプレビューと、下にサムネイルの列。<router-link to="/docs/viewer"
              >詳細ビューア</router-link
            >
            を参照
          </td>
        </tr>
        <tr>
          <td><strong>地図</strong></td>
          <td>
            位置情報のあるファイルを地図に表示。<router-link to="/docs/map">地図</router-link>
            を参照
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      件数が多いときは少しずつ読み込みます。一覧の最後の
      <strong>さらに読み込む</strong> で続きを表示します（読み込む件数は設定の
      <strong>検索</strong> で変えられます）。
    </p>

    <h2>ファイルを開く</h2>
    <ul>
      <li>
        <kbd>Enter</kbd>
        またはダブルクリックで、メディアタイプごとに設定した既定の外部プログラムで開きます。設定していない場合は、Windows
        でその種類に関連付けられたアプリで開きます（フォルダグループは MediaDeck
        の中でそのフォルダを開きます）。
      </li>
      <li>
        MediaDeck の中で見るときは、<router-link to="/docs/viewer">詳細</router-link>
        表示に切り替えます。
      </li>
      <li>
        設定の <router-link to="/docs/settings">外部プログラム</router-link>
        に登録したほかのアプリは、右クリックメニューに
        <strong>〈ツール名〉 で開く</strong>（ツール名が空欄のときは
        <strong>外部プログラムで開く</strong>）として並びます。
      </li>
      <li>
        動画は <strong>サムネイルの位置から再生</strong>、PDF とアーカイブは
        <strong>サムネイルのページから表示</strong> で、サムネイルに使われている場面から開けます。
      </li>
    </ul>

    <h2>ファイルの操作</h2>
    <p>
      ファイルを右クリックすると、次の操作ができます。複数選択してまとめて操作することもできます。
    </p>
    <table>
      <thead>
        <tr>
          <th>操作</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>フォルダを開く</strong></td>
          <td>エクスプローラーでファイルを選んだ状態で開きます</td>
        </tr>
        <tr>
          <td><strong>ファイルパスをコピー</strong>・<strong>ファイルをコピー</strong></td>
          <td>ほかのアプリに貼り付けられます</td>
        </tr>
        <tr>
          <td><strong>画像をコピー</strong></td>
          <td>画像そのものをクリップボードにコピーします</td>
        </tr>
        <tr>
          <td><strong>名前を変更...</strong>（<kbd>F2</kbd>）</td>
          <td>ファイル名を変えます。評価やタグはそのまま残ります</td>
        </tr>
        <tr>
          <td><strong>移動...</strong></td>
          <td>登録フォルダのツリーから移動先を選びます（ライブラリの中だけ）</td>
        </tr>
        <tr>
          <td><strong>ごみ箱へ移動</strong></td>
          <td>
            ファイルを Windows のごみ箱へ移します。ファイルは戻せますが、MediaDeck
            に登録したタグなどの情報は消えます
          </td>
        </tr>
        <tr>
          <td><strong>データベースから削除</strong>（<kbd>Delete</kbd>）</td>
          <td>ライブラリから外します。ファイル自体は残ります</td>
        </tr>
      </tbody>
    </table>
    <p>
      ほかに、<strong>アルバムへ追加</strong>・<strong>サムネイルを再生成...</strong>・<strong>メタデータを更新</strong>・<strong
        >再解析</strong
      >
      があります。ファイルをエクスプローラーなどほかのアプリへドラッグするとコピーできます。
    </p>

    <DocFigure
      name="docs-context-menu"
      alt="ファイルの右クリックメニュー"
      todo="グリッドでファイルを右クリックしたメニュー（メニュー周辺だけ切り抜き）"
      aspect="8 / 7"
      caption="ファイルの右クリックメニュー"
    />

    <h2>ドロップして登録する</h2>
    <p>
      エクスプローラーからビューアにファイルやフォルダをドロップすると登録できます。登録フォルダの外にある場合は、そのフォルダ（ファイルならそれが入っているフォルダ）をライブラリに追加するか確認してから追加・スキャンします。
    </p>

    <h2>戻る・進む</h2>
    <p>
      検索条件を変えるたびに履歴が残ります。<kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd
        >→</kbd
      >
      やマウスの戻る／進むボタンで前の条件に戻れます。
    </p>
  </div>

  <div v-else>
    <h1>The main window</h1>

    <h2>Parts of the window</h2>
    <DocFigure
      name="docs-main-window"
      alt="The MediaDeck main window: the folder list on the left, a grid of thumbnails in the middle, and the detail pane on the right"
      :markers="[
        { x: 49.5, y: 3.3 },
        { x: 84.8, y: 2.6 },
        { x: 8, y: 45 },
        { x: 39, y: 7.6 },
        { x: 43.2, y: 47.8 },
        { x: 88, y: 7.6 },
        { x: 59, y: 96 },
      ]"
      :items="[
        'Tabs',
        'Menu',
        'Left pane (folders, albums, tags)',
        'Toolbar (search bar, Sort, Group by, Filter)',
        'Viewer',
        'Detail pane',
        'Status bar (view switcher, thumbnail size)',
      ]"
    />
    <table>
      <thead>
        <tr>
          <th>Area</th>
          <th>What it shows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Title bar</strong></td>
          <td>
            Tabs, <strong>File changes (N)</strong> and <strong>Update</strong> notices (only when
            there is something to show), and the <strong>Menu</strong> button
          </td>
        </tr>
        <tr>
          <td><strong>Left pane</strong></td>
          <td>
            Lists of <strong>folders</strong>, <strong>albums</strong>, and <strong>tags</strong>.
            What you select there sets what is shown
          </td>
        </tr>
        <tr>
          <td><strong>Toolbar</strong></td>
          <td>
            The search bar, <strong>Sort</strong>, <strong>Group by</strong>, and
            <strong>Filter</strong>
          </td>
        </tr>
        <tr>
          <td><strong>Viewer</strong></td>
          <td>The results, in grid, list, detail, or map view</td>
        </tr>
        <tr>
          <td><strong>Detail pane</strong></td>
          <td>Information about the selected files, rating, description, and tags</td>
        </tr>
        <tr>
          <td><strong>Status bar</strong></td>
          <td>
            Item count and search time, view switcher, thumbnail size,
            <strong>View</strong> (information shown on thumbnails), and background tasks
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      Drag the borders between panes to resize them. You can move Sort, Group by, and Filter to the
      left pane in Settings under <strong>UI</strong> &gt; <strong>Toolbar</strong>.
    </p>
    <p>
      <strong>Menu</strong> holds Tag Manager, Folder Manager, Duplicate File Finder, Statistics,
      Web viewer, Settings, Help (About MediaDeck, License information, Send feedback, Log console),
      and Exit.
    </p>

    <h2>Tabs and windows</h2>
    <ul>
      <li>
        Press <kbd>Ctrl</kbd>+<kbd>T</kbd> for a new tab and <kbd>Ctrl</kbd>+<kbd>W</kbd> to close
        one. A new tab starts with the state of the tab you used last.
      </li>
      <li>
        Each tab keeps its own search, sort, filter, grouping, view, pane sizes, and expanded tree
        items, and they are restored the next time you start MediaDeck.
      </li>
      <li>
        Right-click a tab to <strong>Rename tab</strong>, <strong>Move tab to new window</strong>,
        <strong>Move tab to another window</strong>, or <strong>Close tab</strong>.
      </li>
      <li>
        When you close a window that still has tabs, you can move them to another window or close
        them.
      </li>
      <li>
        To avoid closing tabs by accident, hide the close button in Settings under
        <strong>UI</strong> &gt; <strong>Tabs</strong> (you can still close tabs from the
        right-click menu).
      </li>
    </ul>

    <h2>The four views</h2>
    <p>Switch between them with the buttons in the status bar.</p>
    <table>
      <thead>
        <tr>
          <th>View</th>
          <th>What it shows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Grid</strong></td>
          <td>
            Thumbnails. Change their size in the status bar, and use <strong>View</strong> to show
            an overlay or details on them
          </td>
        </tr>
        <tr>
          <td><strong>List</strong></td>
          <td>A table of file name, resolution, size, date created, and rating</td>
        </tr>
        <tr>
          <td><strong>Detail</strong></td>
          <td>
            A large preview with a strip of thumbnails below. See
            <router-link to="/docs/viewer">Detail viewer</router-link>
          </td>
        </tr>
        <tr>
          <td><strong>Map</strong></td>
          <td>
            Files with location data on a map. See <router-link to="/docs/map">Map</router-link>
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      Large results load in batches. Select <strong>Load more</strong> at the end of the list to
      show more (change the batch sizes in Settings under <strong>Search</strong>).
    </p>

    <h2>Opening files</h2>
    <ul>
      <li>
        Press <kbd>Enter</kbd> or double-click to open a file in the default external program set
        for its media type, or, if none is set, in the app Windows associates with it (a folder
        group opens its folder inside MediaDeck).
      </li>
      <li>
        To view files inside MediaDeck, switch to the
        <router-link to="/docs/viewer">Detail</router-link> view.
      </li>
      <li>
        Other apps registered under
        <router-link to="/docs/settings">External programs</router-link> appear directly in the
        right-click menu as <strong>Open with &lt;tool name&gt;</strong> (or
        <strong>Open with external program</strong> if the tool name is empty).
      </li>
      <li>
        <strong>Play from thumbnail position</strong> (videos) and
        <strong>Show from thumbnail page</strong> (PDFs and archives) open a file at the point used
        for its thumbnail.
      </li>
    </ul>

    <h2>Working with files</h2>
    <p>Right-click a file, or several selected files, for these actions.</p>
    <table>
      <thead>
        <tr>
          <th>Action</th>
          <th>What it does</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Open file location</strong></td>
          <td>Opens File Explorer with the file selected</td>
        </tr>
        <tr>
          <td><strong>Copy file path</strong>, <strong>Copy file</strong></td>
          <td>Paste into other apps</td>
        </tr>
        <tr>
          <td><strong>Copy image</strong></td>
          <td>Copies the image itself to the clipboard</td>
        </tr>
        <tr>
          <td><strong>Rename...</strong> (<kbd>F2</kbd>)</td>
          <td>Renames the file. Its rating and tags are kept</td>
        </tr>
        <tr>
          <td><strong>Move to...</strong></td>
          <td>Choose a destination from your library folders (only within the library)</td>
        </tr>
        <tr>
          <td><strong>Move to Recycle Bin</strong></td>
          <td>
            Moves the file to the Windows Recycle Bin. You can restore the file, but its tags and
            other information in MediaDeck are lost
          </td>
        </tr>
        <tr>
          <td><strong>Remove from database</strong> (<kbd>Delete</kbd>)</td>
          <td>Removes the file from the library. The file itself is kept</td>
        </tr>
      </tbody>
    </table>
    <p>
      There are also <strong>Add to album</strong>, <strong>Regenerate thumbnail</strong>,
      <strong>Update metadata</strong>, and <strong>Reanalyze</strong>. Drag files to File Explorer
      or another app to copy them.
    </p>

    <DocFigure
      name="docs-context-menu"
      alt="The right-click menu of a file"
      aspect="8 / 7"
      caption="The right-click menu of a file"
    />

    <h2>Drop files to add them</h2>
    <p>
      Drop files or folders from File Explorer onto the viewer to add them. If they are outside your
      library folders, MediaDeck asks whether to add the folder (for a file, the folder that
      contains it) to your library, then adds and scans it.
    </p>

    <h2>Back and forward</h2>
    <p>
      Every change to the search is kept in a history. Go back with <kbd>Alt</kbd>+<kbd>←</kbd> /
      <kbd>Alt</kbd>+<kbd>→</kbd> or the back and forward buttons on your mouse.
    </p>
  </div>
</template>
