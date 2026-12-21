<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>タグ</h1>
    <p>
      タグには読みとエイリアス（別名）を付けられるので、「富士山」「ふじさん」「Mt.
      Fuji」のどれで入力しても同じタグが見つかります。カテゴリでの分類と、親子関係も使えます。
    </p>

    <h2>ファイルにタグを付ける</h2>
    <ol>
      <li>ファイルを選びます。複数選ぶと、まとめて付けられます。</li>
      <li>
        詳細ペインの <strong>タグを追加...</strong>
        に入力すると、名前・読み・エイリアスに一致するタグが候補に出ます。選ぶと付きます。
      </li>
      <li>
        まだないタグ名を確定すると <strong>新しいタグの作成</strong>
        が開きます。読み・カテゴリ・説明・タグエイリアスを入れて作成します。カテゴリはその場で新しく作ることもできます。
      </li>
    </ol>
    <p>
      詳細ペインのタグを右クリックすると、<strong>タグ名をコピー</strong>・<strong>タグ管理を開く</strong>・<strong
        >タグを外す</strong
      >
      を選べます。
    </p>

    <DocFigure
      name="docs-tag-input"
      alt="詳細ペインのタグ入力欄に候補が出ている様子"
      todo="詳細ペインの「タグを追加...」に読みで入力し候補が出た状態（例: ふじ → 富士山）。詳細ペインだけ切り抜き"
      aspect="9 / 10"
    />

    <h2>サイドバーのタグ一覧</h2>
    <ul>
      <li>
        左ペインの
        <strong>タグ</strong>
        タブに、タグの一覧が表示されます。使用数順・名前順の切り替え、名前での絞り込み、カテゴリへのジャンプができます。
      </li>
      <li>
        タグをクリックすると、そのタグのファイルに切り替わります。<kbd>Ctrl</kbd>
        を押しながらクリックすると、今の条件にそのタグを AND で加えます。
      </li>
      <li>ファイルをタグにドロップすると、そのタグを付けます。</li>
    </ul>

    <h2>タグ管理</h2>
    <p><strong>Menu</strong> &gt; <strong>タグ管理</strong> で、タグをまとめて整理します。</p>
    <DocFigure
      name="docs-tag-manager"
      alt="タグ管理ウィンドウ。左にカテゴリ、中央にタグの一覧、右に選択したタグの詳細"
      todo="タグ管理: カテゴリ数個、親子になったタグ（動物 > 猫）、読みとエイリアス 2 件のあるタグを選択"
      :markers="[
        { x: 13, y: 7.4 },
        { x: 29.8, y: 7.4 },
        { x: 58, y: 9.8 },
        { x: 58.6, y: 41.3 },
        { x: 58.8, y: 71.8 },
      ]"
      :items="[
        'タグカテゴリ',
        'タグの一覧（別のカテゴリに親があるタグは、上に親の名前が付く）',
        'タグ名・読み',
        '親タグ',
        'タグエイリアス',
      ]"
      aspect="11 / 8"
    />
    <table>
      <thead>
        <tr>
          <th>項目</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>タグカテゴリ</strong></td>
          <td>
            「人物」「場所」のような分類。カテゴリを削除すると、中のタグは「カテゴリなし」に移ります
          </td>
        </tr>
        <tr>
          <td><strong>タグ名</strong></td>
          <td>同じ名前のタグは作れません</td>
        </tr>
        <tr>
          <td><strong>読み</strong></td>
          <td>ふりがな。読みでも検索できます</td>
        </tr>
        <tr>
          <td><strong>親タグ</strong></td>
          <td>下の「親タグ」を参照</td>
        </tr>
        <tr>
          <td><strong>説明</strong></td>
          <td>メモ</td>
        </tr>
        <tr>
          <td><strong>タグエイリアス</strong></td>
          <td>別名（読みも付けられます）。エイリアスでも検索できます</td>
        </tr>
      </tbody>
    </table>
    <p>
      <strong>タグを削除</strong> すると、そのタグはすべてのファイルから外れます。元には戻せません。
    </p>

    <h2>親タグ</h2>
    <p>
      「動物」の下に「猫」「犬」のように、タグを親子にできます。親のタグで検索・フィルターすると、子のタグが付いたファイルも見つかります。
    </p>
    <ul>
      <li>
        タグ管理の一覧でタグを別のタグにドラッグすると、その子になります。空いている所にドロップすると親を外します。
      </li>
      <li>タグの <strong>親タグ</strong> 欄で、親にするタグを検索して選ぶこともできます。</li>
      <li>子のあるタグを削除すると、子のタグは削除したタグの親につながります。</li>
    </ul>
  </div>

  <div v-else>
    <h1>Tags</h1>
    <p>
      Tags can have a reading and aliases, so "Mt. Fuji", "Fujisan", and "富士山" all find the same
      tag. You can sort tags into categories and nest them under parent tags.
    </p>

    <h2>Tagging files</h2>
    <ol>
      <li>Select files. Select several to tag them all at once.</li>
      <li>
        Type in <strong>Add tags...</strong> in the detail pane. Tags whose name, reading, or alias
        matches are suggested; choose one to add it.
      </li>
      <li>
        If you enter a name that does not exist yet, <strong>Create new tag</strong> opens. Fill in
        the reading, category, description, and tag aliases, then create it. You can create a new
        category right there too.
      </li>
    </ol>
    <p>
      Right-click a tag in the detail pane to <strong>Copy tag name</strong>,
      <strong>Open Tag Manager</strong>, or <strong>Remove tag</strong>.
    </p>

    <DocFigure
      name="docs-tag-input"
      alt="Tag suggestions in the tag box of the detail pane"
      aspect="9 / 10"
    />

    <h2>Tag list in the sidebar</h2>
    <ul>
      <li>
        The <strong>Tags</strong> tab in the left pane lists your tags. Sort them by usage count or
        name, filter them by name, or jump to a category.
      </li>
      <li>
        Select a tag to show its files. <kbd>Ctrl</kbd>+click adds the tag to the current search
        with AND.
      </li>
      <li>Drop files onto a tag to tag them.</li>
    </ul>

    <h2>Tag Manager</h2>
    <p>Organize tags in <strong>Menu</strong> &gt; <strong>Tag Manager</strong>.</p>
    <DocFigure
      name="docs-tag-manager"
      alt="The Tag Manager window: categories on the left, the tag list in the middle, and the selected tag on the right"
      :markers="[
        { x: 13, y: 7.4 },
        { x: 29.8, y: 7.4 },
        { x: 58, y: 9.8 },
        { x: 58.6, y: 41.3 },
        { x: 58.8, y: 71.8 },
      ]"
      :items="[
        'Tag categories',
        'Tag list (a parent in another category is shown above the tag)',
        'Tag name and reading',
        'Parent tag',
        'Tag aliases',
      ]"
      aspect="11 / 8"
    />
    <table>
      <thead>
        <tr>
          <th>Field</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Tag categories</strong></td>
          <td>
            Groups such as "People" or "Places". When you delete a category, its tags move to "No
            category"
          </td>
        </tr>
        <tr>
          <td><strong>Tag name</strong></td>
          <td>Each tag needs a unique name</td>
        </tr>
        <tr>
          <td><strong>Reading</strong></td>
          <td>How the name is read. You can search by it</td>
        </tr>
        <tr>
          <td><strong>Parent tag</strong></td>
          <td>See "Parent tags" below</td>
        </tr>
        <tr>
          <td><strong>Description</strong></td>
          <td>A note</td>
        </tr>
        <tr>
          <td><strong>Tag aliases</strong></td>
          <td>Other names, each with an optional reading. You can search by them</td>
        </tr>
      </tbody>
    </table>
    <p><strong>Delete tag</strong> removes the tag from every file. This cannot be undone.</p>

    <h2>Parent tags</h2>
    <p>
      Nest tags, for example "Cat" and "Dog" under "Animal". Searching or filtering by the parent
      also finds files tagged with its children.
    </p>
    <ul>
      <li>
        In the Tag Manager list, drag a tag onto another tag to make it a child. Drop it on an empty
        area to remove its parent.
      </li>
      <li>You can also search for and pick a tag in the <strong>Parent tag</strong> field.</li>
      <li>When you delete a tag that has children, they move up to the deleted tag's parent.</li>
    </ul>
  </div>
</template>
