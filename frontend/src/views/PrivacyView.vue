<script setup lang="ts">
import { useLocale } from '@/i18n'
import { ISSUES_URL } from '@/links'

const { locale } = useLocale()
const LAST_UPDATED = '2026-12-21'
const OSM_PRIVACY_URL = 'https://osmfoundation.org/wiki/Privacy_Policy'
const TURNSTILE_PRIVACY_URL = 'https://www.cloudflare.com/turnstile-privacy-policy/'
</script>

<template>
  <main id="main" class="page page-narrow container">
    <template v-if="locale === 'ja'">
      <h1 class="page-title">プライバシーポリシー</h1>
      <p class="page-lead">
        MediaDeck（アプリ本体）と、このサイト（mediadeck.xm-i.net）で扱う情報について説明します。
      </p>
      <div class="prose">
        <p>最終更新日: {{ LAST_UPDATED }}</p>

        <h2>アプリ本体</h2>
        <p>
          MediaDeck は、登録したフォルダのファイルを PC
          上で読み取ってライブラリを作ります。ファイル・タグ・評価・メモ・写真の位置情報などのライブラリの内容（データベースとサムネイル）は
          PC
          の中にだけ保存され、開発者を含む外部へ送られることはありません。利用状況を自動で送る機能（テレメトリ）もありません。
        </p>
        <p>アプリが外部と通信するのは次の場合だけです。</p>
        <table>
          <thead>
            <tr>
              <th scope="col">通信</th>
              <th scope="col">送られるもの</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>更新の確認</td>
              <td>
                新しい版があるかを、ポータブル版は GitHub、Microsoft Store 版は Microsoft Store
                に問い合わせます（その際、アプリのバージョンを送信します）。更新内容の説明は、どちらの版も
                GitHub から取得します。ライブラリの内容は送りません。
              </td>
            </tr>
            <tr>
              <td>地図表示</td>
              <td>
                地図の画像を OpenStreetMap
                のタイルサーバーから取得します。表示している範囲の地図画像を要求するため、IP
                アドレスと表示範囲が OpenStreetMap に伝わります（<a
                  :href="OSM_PRIVACY_URL"
                  target="_blank"
                  rel="noopener noreferrer"
                  >OpenStreetMap Foundation のプライバシーポリシー</a
                >）。写真や位置情報そのものは送りません。
              </td>
            </tr>
            <tr>
              <td>フィードバックの送信</td>
              <td>
                「送信」を押したときだけ、下の「フィードバックで受け取る情報」を開発者に送ります。
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Web ビューアは、PC
          上で動くサーバーに同じネットワーク内の端末から接続する機能です。ライブラリの内容は PC
          と接続した端末の間でだけやり取りされ、開発者には送られません。
        </p>

        <h2>フィードバックで受け取る情報</h2>
        <p>
          アプリの「フィードバック」画面と、このサイトの<router-link to="/feedback"
            >フィードバック</router-link
          >ページから送られた内容を受け取ります。
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">情報</th>
              <th scope="col">必須 / 任意</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>種別・件名・詳細</td>
              <td>必須</td>
            </tr>
            <tr>
              <td>連絡先（メールアドレスや SNS のアカウントなど）</td>
              <td>任意</td>
            </tr>
            <tr>
              <td>スクリーンショット</td>
              <td>任意</td>
            </tr>
            <tr>
              <td>実行環境（アプリのバージョン、OS など）</td>
              <td>任意（アプリでは添付するかを選べます）</td>
            </tr>
            <tr>
              <td>
                ライブラリの統計（ファイル数・データベースのサイズなどの数値のみ。ファイルパス・フォルダ名・タグ名は含みません）
              </td>
              <td>任意（アプリから送る場合のみ）</td>
            </tr>
            <tr>
              <td>直近のログ（最大 100 行。ログ内のユーザー名は伏せ字にします）</td>
              <td>任意（アプリから送る場合のみ。既定では添付しません）</td>
            </tr>
            <tr>
              <td>送信元の IP アドレス・送信日時</td>
              <td>自動で記録します</td>
            </tr>
          </tbody>
        </table>

        <h3>利用目的</h3>
        <ul>
          <li>不具合の調査と修正、機能の改善のため</li>
          <li>連絡先が書かれている場合に、内容について問い合わせたり回答したりするため</li>
          <li>IP アドレスは、短時間の大量送信やいたずらを防ぐため</li>
        </ul>
        <p>これ以外の目的には使わず、広告などのために第三者へ提供することはありません。</p>

        <h3>利用している外部サービス</h3>
        <ul>
          <li>
            <strong>Cloudflare Turnstile</strong>:
            このサイトのフィードバックフォームで、自動送信（ボット）を防ぐために使います。確認のために、ブラウザの情報が
            Cloudflare に送られます（<a
              :href="TURNSTILE_PRIVACY_URL"
              target="_blank"
              rel="noopener noreferrer"
              >Turnstile のプライバシーポリシー</a
            >）。
          </li>
          <li>
            <strong>Slack</strong>:
            受け取ったフィードバックを開発者に通知するために使います。通知には送られた内容が含まれます。
          </li>
        </ul>

        <h3>保存と削除</h3>
        <p>
          受け取った内容は、開発者が管理するサーバーのデータベースに保存し、改善に必要な間保存します。送った内容の削除を希望する場合は、送信したおおよその日時と件名を添えて、フィードバックページまたは
          <a :href="ISSUES_URL" target="_blank" rel="noopener noreferrer">GitHub の Issues</a>
          からご連絡ください。
        </p>

        <h2>このサイト</h2>
        <ul>
          <li>アクセス解析や広告のための Cookie・トラッキングは使っていません。</li>
          <li>表示言語の選択は、ブラウザ（localStorage）にだけ保存します。</li>
          <li>
            Windows 以外での表示に使う日本語フォントを Google Fonts から読み込むため、ブラウザが
            Google のサーバーに接続します。
          </li>
          <li>サーバーは障害対応と不正アクセス対策のために、一般的なアクセスログを記録します。</li>
        </ul>

        <h2>変更とお問い合わせ</h2>
        <p>
          このポリシーを変更した場合は、このページで最終更新日とあわせてお知らせします。ご質問は<router-link
            to="/feedback"
            >フィードバック</router-link
          >ページからお送りください。
        </p>
      </div>
    </template>

    <template v-else>
      <h1 class="page-title">Privacy Policy</h1>
      <p class="page-lead">
        What information MediaDeck (the app) and this website (mediadeck.xm-i.net) handle.
      </p>
      <div class="prose">
        <p>Last updated: {{ LAST_UPDATED }}</p>

        <h2>The app</h2>
        <p>
          MediaDeck builds its library by reading the files in the folders you register on your PC.
          The contents of the library (files, tags, ratings, notes, photo locations, the database,
          and thumbnails) stay on your PC and are never sent anywhere, including to the developer.
          The app has no telemetry.
        </p>
        <p>The app connects to the internet only in these cases:</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Connection</th>
              <th scope="col">What is sent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Update check</td>
              <td>
                The portable version asks GitHub, and the Microsoft Store version asks the Store,
                whether a new version is available (sending the app version). Both versions get the
                release notes from GitHub. No library data is sent.
              </td>
            </tr>
            <tr>
              <td>Map view</td>
              <td>
                Map images are loaded from the OpenStreetMap tile servers. Because the app requests
                the images for the area on screen, your IP address and that area are visible to
                OpenStreetMap (<a :href="OSM_PRIVACY_URL" target="_blank" rel="noopener noreferrer"
                  >OpenStreetMap Foundation privacy policy</a
                >). Your photos and their locations are not sent.
              </td>
            </tr>
            <tr>
              <td>Sending feedback</td>
              <td>
                Only when you press Send, the information listed under "Information received with
                feedback" is sent to the developer.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          The Web viewer lets devices on the same network connect to a server running on your PC.
          Library data travels only between your PC and those devices, never to the developer.
        </p>

        <h2>Information received with feedback</h2>
        <p>
          We receive what is sent from the Feedback window in the app and from the
          <router-link to="/feedback">Feedback</router-link> page of this website.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Information</th>
              <th scope="col">Required / optional</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Category, subject, and details</td>
              <td>Required</td>
            </tr>
            <tr>
              <td>Contact (an email address or social media account)</td>
              <td>Optional</td>
            </tr>
            <tr>
              <td>Screenshot</td>
              <td>Optional</td>
            </tr>
            <tr>
              <td>Environment (app version, OS, and so on)</td>
              <td>Optional (the app lets you choose whether to attach it)</td>
            </tr>
            <tr>
              <td>
                Library statistics (numbers only, such as file counts and database size; no file
                paths, folder names, or tag names)
              </td>
              <td>Optional (from the app only)</td>
            </tr>
            <tr>
              <td>Recent log (up to 100 lines; user names in the log are masked)</td>
              <td>Optional (from the app only; off by default)</td>
            </tr>
            <tr>
              <td>Sender's IP address and time of sending</td>
              <td>Recorded automatically</td>
            </tr>
          </tbody>
        </table>

        <h3>Purpose</h3>
        <ul>
          <li>To investigate and fix bugs and improve features</li>
          <li>To ask about or reply to your feedback, if you left a contact</li>
          <li>The IP address is used to prevent floods of submissions and abuse</li>
        </ul>
        <p>
          The information is used for no other purpose and is never shared with third parties for
          advertising or similar purposes.
        </p>

        <h3>External services</h3>
        <ul>
          <li>
            <strong>Cloudflare Turnstile</strong>: protects the feedback form on this website from
            bots. Browser information is sent to Cloudflare for the check (<a
              :href="TURNSTILE_PRIVACY_URL"
              target="_blank"
              rel="noopener noreferrer"
              >Turnstile privacy policy</a
            >).
          </li>
          <li>
            <strong>Slack</strong>: notifies the developer of new feedback. The notification
            includes what you sent.
          </li>
        </ul>

        <h3>Storage and deletion</h3>
        <p>
          Feedback is stored in a database on a server managed by the developer for as long as it is
          needed to improve MediaDeck. To have your feedback deleted, contact us through the
          Feedback page or
          <a :href="ISSUES_URL" target="_blank" rel="noopener noreferrer">GitHub Issues</a> with the
          approximate time you sent it and its subject.
        </p>

        <h2>This website</h2>
        <ul>
          <li>No cookies or tracking are used for analytics or advertising.</li>
          <li>Your language choice is stored only in your browser (localStorage).</li>
          <li>
            The site loads Japanese fonts (used on systems other than Windows) from Google Fonts, so
            your browser connects to Google's servers.
          </li>
          <li>The server keeps standard access logs for troubleshooting and to prevent abuse.</li>
        </ul>

        <h2>Changes and contact</h2>
        <p>
          If this policy changes, this page will show the change with a new date. Send questions
          through the <router-link to="/feedback">Feedback</router-link> page.
        </p>
      </div>
    </template>
  </main>
</template>
