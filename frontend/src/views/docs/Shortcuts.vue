<script setup lang="ts">
import { useLocale } from '@/i18n'

const { locale } = useLocale()

interface Shortcut {
  keys: string[][]
  ja: string
  en: string
}

/** keys: 「または」で並べるキーの組み合わせ（内側の配列は同時に押すキー） */
const groups: { ja: string; en: string; shortcuts: Shortcut[] }[] = [
  {
    ja: 'メイン画面',
    en: 'Main window',
    shortcuts: [
      { keys: [['Enter']], ja: '選択したファイルを開く', en: 'Open the selected file' },
      {
        keys: [['F2']],
        ja: '名前を変更（評価・タグは残ります）',
        en: 'Rename the selected file (rating and tags are kept)',
      },
      {
        keys: [['Delete']],
        ja: 'データベースから削除（ファイル自体は残ります）',
        en: 'Remove from database (the file itself is kept)',
      },
      { keys: [['Ctrl', 'F']], ja: '検索欄に移動', en: 'Focus the search bar' },
      { keys: [['Ctrl', 'T']], ja: '新しいタブ', en: 'New tab' },
      { keys: [['Ctrl', 'W']], ja: 'タブを閉じる', en: 'Close the tab' },
      {
        keys: [
          ['Alt', '←'],
          ['Alt', '→'],
        ],
        ja: '検索の履歴を戻る / 進む',
        en: 'Back / forward through the search history',
      },
    ],
  },
  {
    ja: '詳細ビューア',
    en: 'Detail viewer',
    shortcuts: [
      { keys: [['←'], ['→']], ja: '前 / 次のファイル', en: 'Previous / next file' },
      {
        keys: [['F11']],
        ja: 'プレビューだけの全画面（F11 か Esc で戻る）',
        en: 'Full screen preview (F11 or Esc to exit)',
      },
      {
        keys: [['F5']],
        ja: '現在のファイルからスライドショー',
        en: 'Slideshow from the current file',
      },
      {
        keys: [['PageUp'], ['PageDown']],
        ja: 'アーカイブのページをめくる（マウスホイールも可）',
        en: 'Turn the pages of an archive (the mouse wheel works too)',
      },
    ],
  },
  {
    ja: '動画（詳細ビューア）',
    en: 'Videos (detail viewer)',
    shortcuts: [
      {
        keys: [
          ['Shift', '←'],
          ['Shift', '→'],
        ],
        ja: '5 秒戻す / 進める',
        en: 'Back / forward 5 seconds',
      },
    ],
  },
  {
    ja: 'サムネイル選択（動画）',
    en: 'Select thumbnail (videos)',
    shortcuts: [
      { keys: [[','], ['.']], ja: '前 / 次のフレーム', en: 'Previous / next frame' },
      {
        keys: [
          ['Shift', '←'],
          ['Shift', '→'],
        ],
        ja: '1 秒戻す / 進める',
        en: 'Back / forward 1 second',
      },
    ],
  },
  {
    ja: 'スライドショー',
    en: 'Slideshow',
    shortcuts: [
      { keys: [['Space']], ja: '一時停止 / 再開', en: 'Pause / resume' },
      { keys: [['Esc']], ja: 'スライドショーを終了', en: 'End the slideshow' },
    ],
  },
]
</script>

<template>
  <div>
    <h1>{{ locale === 'ja' ? 'キーボードショートカット' : 'Keyboard shortcuts' }}</h1>
    <template v-for="group in groups" :key="group.en">
      <h2>{{ group[locale] }}</h2>
      <table>
        <thead>
          <tr>
            <th>{{ locale === 'ja' ? 'キー' : 'Keys' }}</th>
            <th>{{ locale === 'ja' ? '操作' : 'Action' }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="shortcut in group.shortcuts" :key="shortcut.en">
            <td class="shortcut-keys">
              <template v-for="(combo, comboIndex) in shortcut.keys" :key="comboIndex">
                <span v-if="comboIndex > 0"> / </span>
                <template v-for="(key, keyIndex) in combo" :key="key">
                  <span v-if="keyIndex > 0">+</span><kbd>{{ key }}</kbd>
                </template>
              </template>
            </td>
            <td>{{ shortcut[locale] }}</td>
          </tr>
        </tbody>
      </table>
    </template>
  </div>
</template>

<style scoped>
.shortcut-keys {
  white-space: nowrap;
}
</style>
