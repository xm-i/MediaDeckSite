<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>詳細ペインと評価</h1>
    <p>
      右側の詳細ペインには、選択中のファイルの情報が表示されます。評価・説明・タグはここで編集します。
    </p>

    <h2>表示される情報</h2>
    <DocFigure
      name="docs-detail-pane"
      alt="詳細ペイン。ファイルの情報、評価、説明、タグ。右はメタデータを開いた状態"
      todo="詳細ペイン全体（EXIF のある写真を選択、評価・説明・タグ入り、メタデータを展開）。詳細ペインだけ縦長に切り抜き"
      aspect="5 / 6"
      :markers="[
        { x: 9.5, y: 19 },
        { x: 15.5, y: 30.2 },
        { x: 29, y: 13.7 },
        { x: 17, y: 63.2 },
        { x: 19, y: 80.7 },
        { x: 69, y: 56.8 },
      ]"
      :items="[
        'ファイル',
        'プロパティ（撮影日時・カメラなど）',
        '評価',
        '説明',
        'タグ',
        'メタデータ',
      ]"
      caption="詳細ペイン（右はメタデータを開いたところ）"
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
          <td><strong>ファイル</strong></td>
          <td>ファイル名と場所</td>
        </tr>
        <tr>
          <td><strong>プロパティ</strong></td>
          <td>
            作成日時・更新日時・最終アクセス日時・登録日時・撮影日時、カメラ、レンズ、ファイルサイズ、解像度
          </td>
        </tr>
        <tr>
          <td><strong>評価</strong></td>
          <td>クリックで設定します</td>
        </tr>
        <tr>
          <td><strong>使用回数</strong></td>
          <td>MediaDeck から開いた回数</td>
        </tr>
        <tr>
          <td><strong>説明</strong></td>
          <td>自由なメモ。<code>prop.Description</code> で検索できます</td>
        </tr>
        <tr>
          <td><strong>タグ</strong></td>
          <td><router-link to="/docs/tags">タグ</router-link> を参照</td>
        </tr>
        <tr>
          <td><strong>メタデータ</strong></td>
          <td>
            展開すると、EXIF や動画の形式・コーデック・再生時間、PDF のページ数などを表示します
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      変更はすぐに保存されます。複数のファイルを選ぶと、評価・説明・タグをまとめて変えられます。値がファイルごとに違う項目は「（複数の値）」と表示されます。
    </p>

    <h2>撮影日時とカメラ</h2>
    <ul>
      <li>撮影日時は、画像なら EXIF、動画ならファイルに記録された作成日時から読み取ります。</li>
      <li>
        記録がないファイルは空欄のままです（ファイルの作成日時などで代わりに埋めることはしません）。
      </li>
      <li>
        撮影日時・カメラ・レンズで並べ替え・グループ化・検索ができます（<code>prop.TakenTime</code>、<code
          >prop.CameraModel</code
        >
        など）。
      </li>
    </ul>

    <h2>メタデータを読み直す</h2>
    <p>
      ファイルを編集した後などは、右クリックの <strong>メタデータを更新</strong>
      で情報を読み直します。地図で手動で設定した場所は、メタデータを更新しても残ります。
    </p>

    <h2>読み込みエラー</h2>
    <p>
      壊れたファイルや中身を読めないアーカイブも、サムネイルなしで登録され、通知でお知らせします。詳細ペインには
      <strong>読み込みエラー</strong> と、次のボタンが表示されます。
    </p>
    <ul>
      <li>
        <strong>再解析</strong>:
        もう一度読み込みます。対応が改善された版に更新したあとにも使えます。
      </li>
      <li><strong>フォルダを開く</strong>: エクスプローラーでファイルを確認します。</li>
    </ul>
    <p>読み込みエラーのファイルは <code>prop.HealthStatus</code> で探せます。</p>
  </div>

  <div v-else>
    <h1>Details, ratings, and notes</h1>
    <p>
      The detail pane on the right shows information about the selected files. Edit ratings,
      descriptions, and tags here.
    </p>

    <h2>What it shows</h2>
    <DocFigure
      name="docs-detail-pane"
      alt="The detail pane with file information, rating, description, and tags. On the right, the same pane with the metadata expanded"
      aspect="5 / 6"
      :markers="[
        { x: 9.5, y: 19 },
        { x: 15.5, y: 30.2 },
        { x: 29, y: 13.7 },
        { x: 17, y: 63.2 },
        { x: 19, y: 80.7 },
        { x: 69, y: 56.8 },
      ]"
      :items="[
        'File',
        'Properties (date taken, camera, and more)',
        'Rating',
        'Description',
        'Tags',
        'Metadata',
      ]"
      caption="The detail pane (right: with the metadata expanded)"
    />
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>File</strong></td>
          <td>File name and location</td>
        </tr>
        <tr>
          <td><strong>Properties</strong></td>
          <td>
            Date created, modified, accessed, added, and taken, camera, lens, file size, and
            resolution
          </td>
        </tr>
        <tr>
          <td><strong>Rating</strong></td>
          <td>Select to set it</td>
        </tr>
        <tr>
          <td><strong>Usage count</strong></td>
          <td>How many times you opened the file from MediaDeck</td>
        </tr>
        <tr>
          <td><strong>Description</strong></td>
          <td>A free-form note. Search it with <code>prop.Description</code></td>
        </tr>
        <tr>
          <td><strong>Tags</strong></td>
          <td>See <router-link to="/docs/tags">Tags</router-link></td>
        </tr>
        <tr>
          <td><strong>Metadata</strong></td>
          <td>
            Expand it to see EXIF, the format, codecs, and duration of videos, the page count of
            PDFs, and more
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      Changes are saved right away. Select several files to change their rating, description, or
      tags together; fields that differ between them show "(Multiple values)".
    </p>

    <h2>Date taken and camera</h2>
    <ul>
      <li>
        The date taken comes from EXIF for images and from the creation date stored in the file for
        videos.
      </li>
      <li>
        If a file has none, it stays empty (MediaDeck does not fill it in with the file's own
        dates).
      </li>
      <li>
        You can sort, group, and search by date taken, camera, and lens (for example
        <code>prop.TakenTime</code> or <code>prop.CameraModel</code>).
      </li>
    </ul>

    <h2>Reading metadata again</h2>
    <p>
      After editing a file, choose <strong>Update metadata</strong> in its right-click menu to read
      it again. A location you set by hand on the map is kept.
    </p>

    <h2>Read errors</h2>
    <p>
      Broken files and archives whose contents cannot be read are still added, without a thumbnail,
      and a notification tells you about them. The detail pane shows
      <strong>Read error</strong> with these buttons:
    </p>
    <ul>
      <li>
        <strong>Reanalyze</strong>: reads the file again, for example after updating to a version
        with better support.
      </li>
      <li><strong>Open file location</strong>: shows the file in File Explorer.</li>
    </ul>
    <p>Find files with read errors with <code>prop.HealthStatus</code>.</p>
  </div>
</template>
