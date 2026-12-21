<script setup lang="ts">
import { computed } from 'vue'
import { useLocale, type Locale } from '@/i18n'
import { ISSUES_URL } from '@/links'

/** 回答は HTML を含まない文の配列（段落ごと）。リンクはテンプレート側で項目の id ごとに足す */
interface FaqItem {
  id: string
  q: string
  a: string[]
}

interface FaqGroup {
  title: string
  items: FaqItem[]
}

const messages: Record<Locale, { title: string; lead: string; groups: FaqGroup[]; more: string }> =
  {
    ja: {
      title: 'よくある質問',
      lead: '導入前と使い始めによくいただく質問への回答です。',
      more: 'ここにない質問は、フィードバックページまたは GitHub の Issues からお寄せください。',
      groups: [
        {
          title: '導入',
          items: [
            {
              id: 'free',
              q: '本当に無料ですか？広告はありますか？',
              a: [
                '無料です。広告や有料プランはありません。ソースコードは GNU GPL v3.0 で公開しています。',
              ],
            },
            {
              id: 'store-or-zip',
              q: 'Microsoft Store 版とポータブル版（zip）の違いは？',
              a: [
                '機能は同じです。Store 版は Store からインストールでき、ポータブル版はインストール不要で zip を展開して使います。どちらもアプリ内から更新できます。迷ったら Store 版をおすすめします。',
              ],
            },
            {
              id: 'smartscreen',
              q: 'ポータブル版を起動すると「Windows によって PC が保護されました」と表示されます',
              a: [
                'ポータブル版はコード署名をしていないため、初回の起動時に SmartScreen の警告が出ることがあります。「詳細情報」→「実行」で起動できます。気になる場合は Microsoft Store 版をお使いください。',
              ],
            },
            {
              id: 'requirements',
              q: '動作環境は？',
              a: ['Windows 10 バージョン 1809 以降、または Windows 11（x64・ARM64）です。'],
            },
          ],
        },
        {
          title: 'ファイルとライブラリ',
          items: [
            {
              id: 'files-stay',
              q: 'ファイルが移動・コピー・アップロードされることはありますか？',
              a: [
                'ありません。MediaDeck は登録したフォルダのファイルを読み取るだけです。ライブラリ（データベースとサムネイル）も PC の中に保存され、外部には送られません。',
                'ファイル自体を変更するのは、アプリ内で名前の変更・移動・ごみ箱への移動を行ったときだけです。',
              ],
            },
            {
              id: 'library-location',
              q: 'ライブラリはどこに保存されますか？',
              a: [
                '設定の「環境」→「データ」にある「データフォルダを開く」から開けます。ポータブル版の既定の保存先は %AppData%\\MediaDeck、Microsoft Store 版は Store アプリ用のデータフォルダです。ポータブル版では起動時に --base オプションでフォルダを指定すると、設定・データベース・サムネイルがすべてそのフォルダの下に保存されます（例: MediaDeck.exe --base C:\\MediaDeckData）。',
              ],
            },
            {
              id: 'backup',
              q: 'ライブラリをバックアップするには？',
              a: [
                'MediaDeck を終了してから、ライブラリの保存先フォルダをまるごとコピーしてください。アプリの更新でデータベースの形式が変わるときは、更新前に自動でバックアップを取ります。',
              ],
            },
            {
              id: 'delete',
              q: '「データベースから削除」と「ごみ箱へ移動」の違いは？',
              a: [
                '「データベースから削除」（Delete キー）は、ライブラリの登録だけを消し、ファイル自体は残します。「ごみ箱へ移動」は、ファイルを Windows のごみ箱へ移動します。どちらも、MediaDeck に登録したタグや評価などの情報は消えます。',
              ],
            },
            {
              id: 'moved-outside',
              q: 'エクスプローラーでファイルを移動・名前変更したらどうなりますか？',
              a: [
                'MediaDeck が変更を検出し、タイトルバーに通知します。確認画面で、どの変更をライブラリに反映するかを選べます。アプリ内で名前を変更・移動した場合は、タグや評価を保ったまますぐに反映されます。',
              ],
            },
          ],
        },
        {
          title: '表示と対応形式',
          items: [
            {
              id: 'archives',
              q: '7z や RAR のファイルが表示されません',
              a: [
                '7z と RAR は、新しくインストールした場合だけ最初から対象拡張子に入っています。以前の版から使っている場合は、設定の「対象拡張子」に .7z と .rar を追加してください。',
              ],
            },
            {
              id: 'unreadable',
              q: 'サムネイルが表示されないアーカイブがあります',
              a: [
                '読み込めないアーカイブも、サムネイルなしでライブラリに登録し、通知でお知らせします。ファイルが壊れていないかをご確認ください。対応が改善された版に更新したあとは、「サムネイル一括再生成」で「読み込みエラーのファイルも再試行する」を選ぶと作り直せます。',
              ],
            },
            {
              id: 'language',
              q: '表示言語を変えるには？',
              a: [
                '設定の「表示言語 / Display language」で選び、アプリを再起動します。どの言語で表示していても見つけやすいよう、この項目は英語名を併記しています。',
              ],
            },
            {
              id: 'phone',
              q: 'スマートフォンからライブラリを見られますか？',
              a: [
                'メニューから「Web ビューア」を開始し、表示される QR コードを読み取ると、同じネットワーク内のスマートフォンやタブレットのブラウザで見られます。自宅など信頼できるネットワークでのみ使ってください。',
              ],
            },
          ],
        },
        {
          title: 'サポート',
          items: [
            {
              id: 'report',
              q: '不具合を見つけたときは？',
              a: [
                'アプリの「Menu」→「ヘルプ」→「フィードバックを送信」から送ると、アプリのバージョンや OS などの情報を添えられるので調査が早くなります。アプリが起動しない場合は、このサイトのフィードバックページや GitHub の Issues からお送りください。',
              ],
            },
          ],
        },
      ],
    },
    en: {
      title: 'Frequently asked questions',
      lead: 'Answers to common questions before and after you start using MediaDeck.',
      more: "If your question isn't here, send it through the Feedback page or GitHub Issues.",
      groups: [
        {
          title: 'Getting MediaDeck',
          items: [
            {
              id: 'free',
              q: 'Is it really free? Are there ads?',
              a: [
                'Yes, it is free, with no ads or paid plans. The source code is published under the GNU GPL v3.0.',
              ],
            },
            {
              id: 'store-or-zip',
              q: 'What is the difference between the Microsoft Store version and the portable zip?',
              a: [
                'They have the same features. The Store version installs from the Store; the portable version needs no installation, you just extract the zip. Both update from inside the app. If unsure, choose the Store version.',
              ],
            },
            {
              id: 'smartscreen',
              q: 'The portable version shows "Windows protected your PC"',
              a: [
                'The portable version is not code-signed, so SmartScreen may warn you the first time. Click "More info" and then "Run anyway". If you prefer to avoid this, use the Microsoft Store version.',
              ],
            },
            {
              id: 'requirements',
              q: 'What are the system requirements?',
              a: ['Windows 10 version 1809 or later, or Windows 11 (x64 or ARM64).'],
            },
          ],
        },
        {
          title: 'Files and the library',
          items: [
            {
              id: 'files-stay',
              q: 'Are my files moved, copied, or uploaded?',
              a: [
                'No. MediaDeck only reads the files in the folders you register. The library (database and thumbnails) stays on your PC and is never sent anywhere.',
                'Files themselves change only when you rename, move, or send them to the Recycle Bin from inside the app.',
              ],
            },
            {
              id: 'library-location',
              q: 'Where is the library stored?',
              a: [
                'You can open it with "Open data folder" in Settings under Environment > Data. The portable version stores it in %AppData%\\MediaDeck by default, and the Microsoft Store version uses its Store app data folder. With the portable version, start MediaDeck with the --base option to keep the settings, database, and thumbnails under a folder of your choice (for example: MediaDeck.exe --base C:\\MediaDeckData).',
              ],
            },
            {
              id: 'backup',
              q: 'How do I back up the library?',
              a: [
                'Close MediaDeck and copy the whole library folder. When an update changes the database format, the app backs up the database automatically before upgrading.',
              ],
            },
            {
              id: 'delete',
              q: 'What is the difference between "Remove from database" and "Move to Recycle Bin"?',
              a: [
                '"Remove from database" (the Delete key) only removes the file from the library and keeps the file itself. "Move to Recycle Bin" sends the file to the Windows Recycle Bin. Either way, the tags, rating, and other information in MediaDeck are lost.',
              ],
            },
            {
              id: 'moved-outside',
              q: 'What happens if I move or rename files in File Explorer?',
              a: [
                'MediaDeck detects the change and shows a notice in the title bar. In the review window you choose which changes to apply to the library. Renaming or moving files inside the app is applied immediately and keeps their tags and ratings.',
              ],
            },
          ],
        },
        {
          title: 'Viewing and supported files',
          items: [
            {
              id: 'archives',
              q: "7z and RAR files don't show up",
              a: [
                '7z and RAR are in the target extensions only for new installations. If you have used an earlier version, add .7z and .rar to "File extensions to scan" in Settings.',
              ],
            },
            {
              id: 'unreadable',
              q: 'Some archives have no thumbnail',
              a: [
                'Archives that cannot be read are still added to the library without a thumbnail, and a notice tells you about them. Check that the files are not damaged. After updating to a version with better support, run "Regenerate thumbnails" with "Retry files with read errors" turned on.',
              ],
            },
            {
              id: 'language',
              q: 'How do I change the display language?',
              a: [
                'Choose it under "Display language" in Settings and restart the app. In every language the setting is also labeled in English, so you can find it even if you cannot read the current language.',
              ],
            },
            {
              id: 'phone',
              q: 'Can I view my library from a phone?',
              a: [
                'Start the Web viewer from the menu and scan the QR code. Phones and tablets on the same network can then browse the library in a web browser. Use it only on a network you trust, such as your home network.',
              ],
            },
          ],
        },
        {
          title: 'Support',
          items: [
            {
              id: 'report',
              q: 'I found a bug. What should I do?',
              a: [
                'Send it from Menu → Help → Send feedback in the app: it can attach the app version and OS, which speeds up the investigation. If the app does not start, use the Feedback page on this website or GitHub Issues.',
              ],
            },
          ],
        },
      ],
    },
  }

const { locale } = useLocale()
const t = computed(() => messages[locale.value])
</script>

<template>
  <main id="main" class="page page-narrow container">
    <h1 class="page-title">{{ t.title }}</h1>
    <p class="page-lead">{{ t.lead }}</p>

    <nav class="toc" :aria-label="t.title">
      <ul>
        <li v-for="group in t.groups" :key="group.title">
          <span class="toc-group">{{ group.title }}</span>
          <ul>
            <li v-for="item in group.items" :key="item.id">
              <a :href="`#${item.id}`">{{ item.q }}</a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <div class="prose">
      <section v-for="group in t.groups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <div v-for="item in group.items" :key="item.id" class="faq-item">
          <h3 :id="item.id">{{ item.q }}</h3>
          <p v-for="(paragraph, index) in item.a" :key="index">{{ paragraph }}</p>
          <p v-if="item.id === 'store-or-zip' || item.id === 'smartscreen'">
            <router-link to="/download">{{
              locale === 'ja' ? 'ダウンロード' : 'Download'
            }}</router-link>
          </p>
        </div>
      </section>
      <p class="more">
        {{ t.more }}
        <router-link to="/feedback">{{
          locale === 'ja' ? 'フィードバック' : 'Feedback'
        }}</router-link>
        ・
        <a :href="ISSUES_URL" target="_blank" rel="noopener noreferrer">GitHub Issues</a>
      </p>
    </div>
  </main>
</template>

<style scoped>
.toc {
  padding: var(--space-6);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  font-size: var(--text-small);
}

.toc ul {
  list-style: none;
}

.toc > ul {
  display: grid;
  gap: var(--space-4);
}

.toc-group {
  display: block;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.toc a {
  color: var(--text-secondary);
}

.toc a:hover {
  color: var(--accent-text);
  text-decoration: underline;
}

.faq-item h3 {
  scroll-margin-top: calc(var(--header-height) + var(--space-6));
}

.more {
  margin-top: var(--space-12);
}
</style>
