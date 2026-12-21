<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>並べ替え・フィルター・グループ化</h1>
    <p>
      ツールバーの <strong>並べ替え</strong>・<strong>グループ化</strong>・<strong
        >フィルター</strong
      >
      で、検索結果の並び順と見せ方を変えます。どれもタブごとに保存されます。設定の
      <strong>UI</strong> &gt;
      <strong>ツールバー</strong> で、それぞれ左ペインに移すこともできます。
    </p>

    <h2>並べ替え</h2>
    <p>並べ替えの一覧から選びます。使える項目は次のとおりです。</p>
    <p>
      ファイルパス、作成日時、更新日時、最終アクセス日時、登録日時、撮影日時、ファイルサイズ、再生時間、位置情報、評価、解像度、使用回数、ランダム
    </p>
    <p>
      メニューの <strong>並べ替えの設定...</strong> で <strong>並べ替えの管理</strong>
      を開くと、複数の項目を組み合わせた並べ替え（例: 評価の降順 →
      撮影日時の昇順）を名前を付けて保存できます。項目ごとに昇順・降順を選べ、一覧に出る順番も並べ替えられます。
    </p>

    <DocFigure
      name="docs-sort-manager"
      alt="並べ替えの管理ウィンドウ。左に並べ替えの一覧、右に選んだ並べ替えの項目"
      todo="並べ替えの管理: 1 件を選んで項目 2 つを組み合わせた状態"
      aspect="3 / 2"
    />

    <h2>フィルター</h2>
    <p>
      フィルターは、よく使う絞り込みを名前を付けて保存しておき、ワンクリックで切り替える機能です。複数を同時に適用でき、ツールバーのフィルターボタンには適用中の件数が表示されます。<strong
        >すべて解除</strong
      >
      で外せます。
    </p>
    <p>
      <strong>フィルターの設定...</strong> で <strong>フィルター管理</strong>
      を開き、フィルター条件を作ります。1 つの条件には、次のフィルター項目を組み合わせられます。
    </p>
    <DocFigure
      name="docs-filter-manager"
      alt="フィルター管理ウィンドウ"
      todo="フィルター管理: 条件 2〜3 件、1 件を選んでタグ・評価など項目 2 つを適用中"
      aspect="8 / 5"
    />
    <table>
      <thead>
        <tr>
          <th>フィルター項目</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>タグ</strong></td>
          <td>タグを含む／含まない（子のタグも対象）</td>
        </tr>
        <tr>
          <td><strong>ファイルパス</strong></td>
          <td>パスに文字列を含む／含まない</td>
        </tr>
        <tr>
          <td><strong>解像度</strong></td>
          <td>幅・高さ・解像度（面積）の比較</td>
        </tr>
        <tr>
          <td><strong>評価</strong></td>
          <td>評価の比較</td>
        </tr>
        <tr>
          <td><strong>メディアタイプ</strong></td>
          <td>画像ファイル・動画ファイルなど</td>
        </tr>
        <tr>
          <td><strong>再生時間</strong></td>
          <td>再生時間の範囲</td>
        </tr>
        <tr>
          <td><strong>位置情報</strong></td>
          <td>位置情報の有無、範囲</td>
        </tr>
        <tr>
          <td><strong>ファイルの有無</strong></td>
          <td>ファイルが存在する／しない</td>
        </tr>
        <tr>
          <td><strong>フォルダグループ</strong></td>
          <td>フォルダグループ内／外</td>
        </tr>
      </tbody>
    </table>

    <h2>グループ化</h2>
    <DocFigure
      name="docs-grouping"
      alt="フォルダでグループ化したグリッドと、右側のグループ一覧"
      todo="グループ化（撮影日時 または フォルダ）したグリッド、右側にグループ一覧を開いた状態"
      :markers="[
        { x: 66.2, y: 5.2 },
        { x: 48.5, y: 12 },
        { x: 71.5, y: 12 },
      ]"
      :items="['グループ化の選択', 'グループの見出し', 'グループの一覧']"
    />
    <p>
      結果を見出しで区切って表示します。グループ化できる項目は、作成日時、更新日時、登録日時、撮影日時、フォルダ、メディアタイプ、評価、ファイルサイズ、解像度、拡張子、再生時間です。
    </p>
    <ul>
      <li>
        右側に折りたためるグループの一覧が出て、クリックでそのグループへ移動します。一覧を閉じているときは
        <strong>グループへジャンプ</strong> ボタンを使います。
      </li>
      <li>
        <strong>グループ化の設定...</strong> で <strong>グループ化管理</strong>
        を開くと、一覧に出る項目の順番を変えられます。
      </li>
    </ul>
    <p>管理ウィンドウでの変更はすぐに反映され、ウィンドウを閉じると保存されます。</p>
  </div>

  <div v-else>
    <h1>Sort, filter, and group</h1>
    <p>
      <strong>Sort</strong>, <strong>Group by</strong>, and <strong>Filter</strong> in the toolbar
      change the order and layout of the results. Each tab keeps its own choices. You can move any
      of them to the left pane in Settings under <strong>UI</strong> &gt; <strong>Toolbar</strong>.
    </p>

    <h2>Sort</h2>
    <p>Choose from the sort list. You can sort by:</p>
    <p>
      File path, date created, date modified, date accessed, date added, date taken, file size,
      duration, location, rating, resolution, usage count, and random
    </p>
    <p>
      Open the <strong>Sort Manager</strong> with <strong>Sort settings...</strong> to save a named
      sort that combines several keys (for example rating descending, then date taken ascending).
      Each key can be ascending or descending, and you can reorder the list.
    </p>

    <DocFigure
      name="docs-sort-manager"
      alt="The Sort Manager window: the list of sorts on the left, and the keys of the selected sort on the right"
      aspect="3 / 2"
    />

    <h2>Filter</h2>
    <p>
      Filters are named sets of conditions you can switch on with one click. You can apply several
      at once; the Filter button in the toolbar shows how many are active, and
      <strong>Clear all</strong> removes them.
    </p>
    <p>
      Create filter conditions in the <strong>Filter Manager</strong>, opened with
      <strong>Filter settings...</strong>. A condition can combine these filter items:
    </p>
    <DocFigure name="docs-filter-manager" alt="The Filter Manager window" aspect="8 / 5" />
    <table>
      <thead>
        <tr>
          <th>Filter item</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tag</strong></td>
          <td>Has or doesn't have a tag (child tags included)</td>
        </tr>
        <tr>
          <td><strong>File path</strong></td>
          <td>The path contains or doesn't contain text</td>
        </tr>
        <tr>
          <td><strong>Resolution</strong></td>
          <td>Compare width, height, or resolution (area)</td>
        </tr>
        <tr>
          <td><strong>Rating</strong></td>
          <td>Compare the rating</td>
        </tr>
        <tr>
          <td><strong>Media type</strong></td>
          <td>Image files, video files, and so on</td>
        </tr>
        <tr>
          <td><strong>Duration</strong></td>
          <td>A range of durations</td>
        </tr>
        <tr>
          <td><strong>Location</strong></td>
          <td>Has coordinates or not, or within an area</td>
        </tr>
        <tr>
          <td><strong>File existence</strong></td>
          <td>The file exists or not</td>
        </tr>
        <tr>
          <td><strong>Folder group</strong></td>
          <td>In or not in a folder group</td>
        </tr>
      </tbody>
    </table>

    <h2>Group by</h2>
    <DocFigure
      name="docs-grouping"
      alt="A grid grouped by folder, with the group list on the right"
      :markers="[
        { x: 66.2, y: 5.2 },
        { x: 48.5, y: 12 },
        { x: 71.5, y: 12 },
      ]"
      :items="['Group by', 'Group heading', 'Group list']"
    />
    <p>
      Splits the results under headings. You can group by date created, modified, added, or taken,
      folder, media type, rating, file size, resolution, extension, or duration.
    </p>
    <ul>
      <li>
        A collapsible list of groups appears on the right; select a group to jump to it. When the
        list is collapsed, use the <strong>Jump to group</strong> button.
      </li>
      <li>
        Open the <strong>Group Manager</strong> with <strong>Group settings...</strong> to change
        the order of the grouping options.
      </li>
    </ul>
    <p>Changes in the manager windows take effect immediately and are saved when you close them.</p>
  </div>
</template>
