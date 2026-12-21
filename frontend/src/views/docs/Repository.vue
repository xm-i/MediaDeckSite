<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>フォルダとアルバム</h1>
    <p>
      左ペインの <strong>フォルダ</strong> と <strong>アルバム</strong>
      で、表示する範囲を選びます。選んだ範囲には、検索欄の条件やフィルターがさらにかかります。
    </p>

    <h2>フォルダ管理</h2>
    <p>
      <strong>Menu</strong> &gt; <strong>フォルダ管理</strong>
      で、ライブラリに入れるフォルダを登録します。
    </p>
    <ul>
      <li><strong>追加</strong>: フォルダを登録します。</li>
      <li>
        <strong>すべてスキャン</strong> / <strong>このフォルダをスキャン</strong>:
        新しいファイルを探して登録します。
      </li>
      <li>
        <strong>起動時に自動でスキャンする</strong>: MediaDeck
        の起動時にそのフォルダをスキャンします。
      </li>
      <li>
        <strong>サブフォルダをグループ化</strong>: すぐ下のサブフォルダを、それぞれ 1
        つのアイテム（フォルダグループ）として登録します。1
        話ずつのフォルダに分かれた動画や、ページの画像が入ったフォルダを 1
        つの作品として扱うときに使います。
      </li>
      <li>
        <strong>このフォルダの登録を解除</strong>:
        フォルダをライブラリから外します。ファイル自体は削除されません。
      </li>
    </ul>
    <p>
      登録後は、エクスプローラーなどでのファイルの追加・移動・名前変更・削除も検出します（<router-link
        to="/docs/tools"
        >ファイルの同期確認</router-link
      >）。
    </p>

    <h2>フォルダの一覧</h2>
    <ul>
      <li>
        登録フォルダがツリーで表示されます。フォルダをクリックすると、その中のファイルに切り替わります。
      </li>
      <li><strong>サブフォルダを含める</strong>: 下の階層のファイルもまとめて表示します。</li>
      <li>
        <strong>フォルダグループの中身も表示</strong>:
        フォルダグループの中のファイルは普段は隠れています。オンにすると個別のファイルとしても表示します（そのフォルダグループのフォルダを開いたときは自動で表示されます）。
      </li>
      <li>右クリックの <strong>エクスプローラーで開く</strong> でフォルダを開けます。</li>
    </ul>

    <h2>アルバム</h2>
    <p>
      アルバムは、フォルダとは別にファイルをまとめる入れ物です。ファイルは移動せず、1
      つのファイルを複数のアルバムに入れられます。
    </p>
    <ul>
      <li>
        <strong>アルバムを作成</strong>（右クリックでは
        <strong>アルバムを新規作成...</strong>）で作ります。<strong>アルバムパス</strong> に
        <code>旅行/2024</code> のように入れると階層にできます。
      </li>
      <li>
        ファイルを右クリックして <strong>アルバムへ追加</strong>
        を選ぶか、ファイルを左ペインのアルバムにドロップして追加します。
      </li>
      <li><strong>サブアルバムを含める</strong> で、下の階層のアルバムもまとめて表示します。</li>
      <li>
        アルバムの右クリックで <strong>名前を変更...</strong>・<strong>アルバムを削除...</strong>
        ができます。アルバムを削除してもファイルは消えません。
      </li>
    </ul>

    <DocFigure
      name="docs-albums"
      alt="左ペインのアルバムの一覧。階層になったアルバムとスマートアルバム"
      todo="左ペインのアルバムタブ（旅行/2024 などの階層、スマートアルバム 1〜2 個、右クリックメニューを開いた状態）。左ペイン周辺だけ切り抜き"
      aspect="7 / 4"
      caption="アルバムの一覧（アイコンの違うものがスマートアルバム）"
    />

    <h2>スマートアルバム</h2>
    <p>
      スマートアルバムは、検索条件を保存したアルバムです。開くたびにその条件で検索し直すので、新しく登録したファイルも自動で入ります。アルバムの一覧に、通常のアルバムとはアイコンを変えて表示されます。
    </p>
    <ul>
      <li>
        検索欄に条件を入れてから、検索欄の左端の保存ボタン、またはアルバムの右クリックの
        <strong>現在の検索条件をスマートアルバムとして保存...</strong> で作ります。
      </li>
      <li>
        条件を変えたいときは、検索し直してからスマートアルバムを右クリックし、<strong
          >現在の検索条件で更新</strong
        >
        を選びます。
      </li>
    </ul>
  </div>

  <div v-else>
    <h1>Folders and albums</h1>
    <p>
      Use <strong>folders</strong> and <strong>albums</strong> in the left pane to choose what to
      show. Search conditions and filters are then applied within that selection.
    </p>

    <h2>Folder Manager</h2>
    <p>
      Add the folders for your library in <strong>Menu</strong> &gt;
      <strong>Folder Manager</strong>.
    </p>
    <ul>
      <li><strong>Add</strong>: adds a folder.</li>
      <li>
        <strong>Scan all</strong> / <strong>Scan this folder</strong>: looks for new files and adds
        them.
      </li>
      <li>
        <strong>Scan automatically on startup</strong>: scans the folder each time MediaDeck starts.
      </li>
      <li>
        <strong>Group subfolders</strong>: adds each subfolder directly below as one item (a folder
        group). Use it for a series split into one folder per episode, or a folder of page images
        that belong together.
      </li>
      <li>
        <strong>Remove this folder</strong>: removes the folder from the library. The files
        themselves are not deleted.
      </li>
    </ul>
    <p>
      Once a folder is added, files added, moved, renamed, or deleted in File Explorer are detected
      too (see <router-link to="/docs/tools">Review file changes</router-link>).
    </p>

    <h2>Folder list</h2>
    <ul>
      <li>Your library folders appear as a tree. Select a folder to show the files in it.</li>
      <li><strong>Include subfolders</strong>: also shows files in folders below it.</li>
      <li>
        <strong>Show folder group contents</strong>: files inside a folder group are normally
        hidden. Turn this on to show them as individual files too (they are shown automatically when
        you open the folder group's own folder).
      </li>
      <li>Right-click a folder and choose <strong>Open in File Explorer</strong> to open it.</li>
    </ul>

    <h2>Albums</h2>
    <p>
      Albums collect files independently of folders. Files are not moved, and one file can be in
      several albums.
    </p>
    <ul>
      <li>
        Create one with <strong>Create album</strong> (or <strong>Create new album...</strong> in
        the right-click menu). Enter an <strong>Album path</strong> such as
        <code>Travel/2024</code> to nest it.
      </li>
      <li>
        Add files with <strong>Add to album</strong> in their right-click menu, or drop them onto an
        album in the left pane.
      </li>
      <li><strong>Include subalbums</strong> also shows files in albums below it.</li>
      <li>
        Right-click an album to <strong>Rename...</strong> or <strong>Delete album...</strong>.
        Deleting an album does not delete its files.
      </li>
    </ul>

    <DocFigure
      name="docs-albums"
      alt="The album list in the left pane, with nested albums and smart albums"
      aspect="7 / 4"
      caption="The album list (smart albums have their own icon)"
    />

    <h2>Smart albums</h2>
    <p>
      A smart album is a saved search. It runs the search again each time you open it, so newly
      added files appear automatically. Smart albums sit in the album list with their own icon.
    </p>
    <ul>
      <li>
        Enter conditions in the search bar, then use the save button at the left of the search bar,
        or right-click the album list and choose
        <strong>Save current search as smart album...</strong>.
      </li>
      <li>
        To change the conditions, search again, right-click the smart album, and choose
        <strong>Update with current search</strong>.
      </li>
    </ul>
  </div>
</template>
