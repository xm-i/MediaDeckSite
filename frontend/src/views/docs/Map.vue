<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>地図</h1>
    <p>
      ステータスバーで <strong>地図</strong>
      に切り替えると、位置情報のある写真や動画を撮影した場所に表示します。
    </p>

    <h2>位置情報</h2>
    <ul>
      <li>位置情報は、登録するときにファイルのメタデータ（GPS 情報）から読み取ります。</li>
      <li>地図の画像は OpenStreetMap から読み込みます。</li>
      <li>位置情報のないファイルは、下の「場所を設定する」で手動で設定できます。</li>
    </ul>

    <h2>地図で見る</h2>
    <ul>
      <li>近い場所のファイルはまとめて 1 つのピン（クラスター）になり、拡大すると分かれます。</li>
      <li>
        今の検索条件・フィルターはそのまま地図にもかかります。たとえば「旅行/2024」のアルバムを選ぶと、その旅行の写真だけが地図に出ます。
      </li>
    </ul>

    <DocFigure
      name="docs-map"
      alt="地図表示。写真のピンが場所ごとにまとまっている"
      todo="地図表示（日本または旅行先、クラスターと単独ピンが混在、「この範囲を一覧表示」ボタンが見える）"
      :markers="[
        { x: 62.3, y: 45.7 },
        { x: 66, y: 13 },
      ]"
      :items="['クラスター（数字は件数）', 'この範囲を一覧表示']"
    />

    <h2>この範囲を一覧表示</h2>
    <p>
      地図を動かして <strong>この範囲を一覧表示</strong>
      を押すと、表示中の範囲にあるファイルを探す「地図の範囲」の条件が検索欄に入り、グリッドに切り替わります。条件を外せば元に戻ります。
    </p>

    <h2>場所を設定する</h2>
    <p>位置情報のないファイルや、位置がずれているファイルに場所を設定できます。</p>
    <ul>
      <li>
        ファイルを選んでから地図を右クリックし、<strong>選択中の N 件の場所をここに設定</strong>
        を選びます。
      </li>
      <li>
        ファイルを地図にドロップして
        <strong>場所をここに設定</strong>
        でも設定できます（別のウィンドウのグリッドからドラッグするなど）。
      </li>
    </ul>
    <DocFigure
      name="docs-map-set-location"
      alt="地図の右クリックメニューに「選択中の 3 件の場所をここに設定」が出ている"
      todo="位置情報のないファイルを 3 件選び、地図を右クリックしたメニュー（周辺だけ切り抜き）"
      aspect="3 / 2"
    />
    <div class="note">
      <p>
        手動で設定した場所は MediaDeck
        のライブラリにだけ保存し、ファイル自体は書き換えません。メタデータを更新しても手動の場所が残ります。
      </p>
    </div>
  </div>

  <div v-else>
    <h1>Map</h1>
    <p>
      Switch to <strong>Map</strong> in the status bar to see photos and videos with location data
      at the place they were taken.
    </p>

    <h2>Location data</h2>
    <ul>
      <li>Locations are read from each file's metadata (GPS data) when it is added.</li>
      <li>Map images are loaded from OpenStreetMap.</li>
      <li>For files without a location, set one by hand (see "Setting a location" below).</li>
    </ul>

    <h2>Browsing the map</h2>
    <ul>
      <li>
        Files close to each other are grouped into one pin (a cluster) that splits as you zoom in.
      </li>
      <li>
        The current search and filters apply to the map too. For example, select the album
        "Travel/2024" to see only the photos from that trip.
      </li>
    </ul>

    <DocFigure
      name="docs-map"
      alt="The map view with photo pins clustered by location"
      :markers="[
        { x: 62.3, y: 45.7 },
        { x: 66, y: 13 },
      ]"
      :items="['Cluster (the number is the item count)', 'List items in this area']"
    />

    <h2>List items in this area</h2>
    <p>
      Move the map and select <strong>List items in this area</strong>. A "Map area" condition for
      the visible area is added to the search bar and the view switches to the grid. Remove the
      condition to go back.
    </p>

    <h2>Setting a location</h2>
    <p>You can set a location for files that have none, or fix one that is wrong.</p>
    <ul>
      <li>
        Select files, right-click the map, and choose
        <strong>Set location of N selected items here</strong>.
      </li>
      <li>
        Or drop files onto the map at <strong>Set location here</strong> (for example, dragged from
        the grid in another window).
      </li>
    </ul>
    <DocFigure
      name="docs-map-set-location"
      alt="The map right-click menu with “Set location of 3 selected items here”"
      aspect="3 / 2"
    />
    <div class="note">
      <p>
        A location you set is stored only in the MediaDeck library; your files are not changed. It
        is kept when you update the metadata.
      </p>
    </div>
  </div>
</template>
