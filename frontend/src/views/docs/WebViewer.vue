<script setup lang="ts">
import DocFigure from '@/components/DocFigure.vue'
import { useLocale } from '@/i18n'

const { locale } = useLocale()
</script>

<template>
  <div v-if="locale === 'ja'">
    <h1>Web ビューア</h1>
    <p>
      Web ビューアを使うと、同じネットワークにつないだスマートフォンやタブレットのブラウザから、PC
      のライブラリを見られます。端末にアプリを入れる必要はありません。
    </p>
    <div class="note">
      <p>
        接続できるのは同じ LAN
        の端末だけです。自宅など、信頼できるネットワークでだけ使ってください。カフェなどの公衆 Wi-Fi
        では使わないでください。
      </p>
    </div>

    <h2>つなぐ</h2>
    <ol>
      <li><strong>Menu</strong> &gt; <strong>Web ビューア</strong> を開きます。</li>
      <li>
        <strong>開始</strong> を押します。初めてのときは Windows
        ファイアウォールの許可を求められることがあります。
      </li>
      <li>
        表示された <strong>QR コード</strong> をスマートフォンのカメラで読み取るか、<strong
          >URL</strong
        >
        をブラウザに入力します。
      </li>
    </ol>
    <ul>
      <li>
        ウィンドウを閉じてもサーバーは動き続けます。止めるときは <strong>停止</strong> を押します。
      </li>
      <li><strong>MediaDeck の起動時に開始する</strong> をオンにすると、毎回自動で開始します。</li>
      <li>
        PC が複数のネットワークにつながっているときは、<strong>QR コードのアドレス</strong>
        でスマートフォンと同じネットワークのアドレスを選びます。
      </li>
    </ul>

    <DocFigure
      name="docs-web-viewer-window"
      alt="Web ビューアのウィンドウ。サーバーの状態と接続用の QR コード"
      todo="Web ビューアのウィンドウ（実行中、QR コードと URL が表示。PIN はぼかすか再発行後に撮る）"
      aspect="5 / 4"
      :markers="[
        { x: 34.5, y: 24.8 },
        { x: 65.5, y: 15.1 },
        { x: 33, y: 39.4 },
      ]"
      :items="['開始／停止', '接続の設定', 'QR コードと URL']"
    />

    <h2>ブラウザでできること</h2>
    <ul>
      <li>キーワードでの検索（タグとフォルダの候補が出ます）</li>
      <li>メディアタイプでの絞り込み（すべて・画像・動画・PDF・アーカイブ）</li>
      <li>並べ替え（既定は登録日時。アプリ本体で登録した並べ替え条件も選べ、逆順にもできます）</li>
      <li>写真・動画の表示、前へ／次へ、ダウンロード</li>
      <li>
        HEIC・RAW・MKV・WMV
        など、ブラウザで表示できない形式はその場で変換して表示します。再生できない動画は
        <strong>外部プレイヤー用 URL をコピー</strong> して VLC などで開けます。
      </li>
    </ul>

    <DocFigure
      name="docs-web-viewer-phone"
      alt="スマートフォンのブラウザで開いた Web ビューア"
      todo="スマートフォンのブラウザで Web ビューアを開いた画面（サムネイル一覧、縦向き）"
      aspect="9 / 19.5"
      caption="スマートフォンのブラウザでの表示"
    />

    <h2>接続の設定</h2>
    <table>
      <thead>
        <tr>
          <th>項目</th>
          <th>内容</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>PIN を必須にする</strong></td>
          <td>
            オンにすると、QR コードで開くか、URL を開いて 6 桁の PIN
            を入力した端末だけが見られます。QR
            コードを読み取るとログイン済みで開くので、ほかの人に見せないでください
          </td>
        </tr>
        <tr>
          <td><strong>HTTPS を使う</strong></td>
          <td>通信を暗号化します。証明書が必要です（下を参照）</td>
        </tr>
        <tr>
          <td><strong>ポート番号</strong></td>
          <td>ほかのアプリと重なって開始できないときに変えます（80、443、1024～65535）</td>
        </tr>
        <tr>
          <td><strong>ドメイン名</strong></td>
          <td>
            自分の DNS サーバーや hosts ファイルでこの PC
            に名前を付けている場合に入れると、その名前で URL と QR コードを作ります
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      「PIN を必須にする」がオンのとき、<strong>QR コードと PIN の再発行</strong> の
      <strong>再発行</strong>
      を押すと、接続中のすべての端末がログアウトします。MediaDeck を再起動したときも再発行されます。
    </p>

    <h2>HTTPS の証明書</h2>
    <ul>
      <li>
        <strong>MediaDeck で作成</strong>: この PC の名前・ドメイン名・IP
        アドレス向けの自己署名証明書を作ります。端末に信頼済みとして登録しない限り、ブラウザに警告が出ます。
      </li>
      <li>
        <strong>ファイルから読み込む</strong>: PFX（.pfx / .p12）または PEM（.pem / .crt /
        .cer）の証明書を秘密鍵と一緒に読み込みます。ドメイン名向けに発行した証明書を使うと警告が出ません。
      </li>
    </ul>
    <p>証明書は秘密鍵とともに、現在のユーザーの Windows 証明書ストアに保存されます。</p>
  </div>

  <div v-else>
    <h1>Web viewer</h1>
    <p>
      The Web viewer lets you browse your PC's library from the browser of a phone or tablet on the
      same network. Nothing needs to be installed on the device.
    </p>
    <div class="note">
      <p>
        Only devices on the same local network can connect. Use it only on a network you trust, such
        as your home network, and never on public Wi-Fi.
      </p>
    </div>

    <h2>Connecting</h2>
    <ol>
      <li>Open <strong>Menu</strong> &gt; <strong>Web viewer</strong>.</li>
      <li>
        Select <strong>Start</strong>. The first time, Windows Firewall may ask for permission.
      </li>
      <li>
        Scan the <strong>QR code</strong> with your phone's camera, or enter the
        <strong>URL</strong> in a browser.
      </li>
    </ol>
    <ul>
      <li>
        The server keeps running after you close the window. Select <strong>Stop</strong> to stop
        it.
      </li>
      <li>Turn on <strong>Start when MediaDeck starts</strong> to start it automatically.</li>
      <li>
        If your PC is on more than one network, choose the address on the same network as your phone
        in <strong>QR code address</strong>.
      </li>
    </ul>

    <DocFigure
      name="docs-web-viewer-window"
      alt="The Web viewer window with the server status and the QR code for connecting"
      aspect="5 / 4"
      :markers="[
        { x: 34.5, y: 24.8 },
        { x: 65.5, y: 15.1 },
        { x: 33, y: 39.4 },
      ]"
      :items="['Start / Stop', 'Connection settings', 'QR code and URL']"
    />

    <h2>What you can do in the browser</h2>
    <ul>
      <li>Search by keyword, with tag and folder suggestions</li>
      <li>Filter by media type (all, images, videos, PDF, archives)</li>
      <li>
        Sort (by date added by default, or with the sort orders saved in the app; can also be
        reversed)
      </li>
      <li>View photos and videos, go to the previous or next one, and download them</li>
      <li>
        Formats that browsers cannot show, such as HEIC, RAW, MKV, and WMV, are converted on the
        fly. For a video that still won't play, use <strong>Copy URL for external player</strong>
        and open it in an app such as VLC.
      </li>
    </ul>

    <DocFigure
      name="docs-web-viewer-phone"
      alt="The Web viewer in a phone browser"
      aspect="9 / 19.5"
      caption="The Web viewer in a phone browser"
    />

    <h2>Connection settings</h2>
    <table>
      <thead>
        <tr>
          <th>Setting</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Require a PIN</strong></td>
          <td>
            Only devices that scan the QR code, or open the URL and enter the 6-digit PIN, can
            browse. Scanning the QR code signs the device in, so don't show it to others
          </td>
        </tr>
        <tr>
          <td><strong>Use HTTPS</strong></td>
          <td>Encrypts the connection. A certificate is required (see below)</td>
        </tr>
        <tr>
          <td><strong>Port number</strong></td>
          <td>Change it if another app uses the port (80, 443, 1024–65535)</td>
        </tr>
        <tr>
          <td><strong>Domain name</strong></td>
          <td>
            If you named this PC with your own DNS server or hosts file, enter the name to use it in
            the URL and QR code
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      When <strong>Require a PIN</strong> is on, selecting <strong>Reissue</strong> under
      <strong>Reissue the QR code and PIN</strong> signs out every connected device. They are also
      reissued when you restart MediaDeck.
    </p>

    <h2>HTTPS certificate</h2>
    <ul>
      <li>
        <strong>Create with MediaDeck</strong>: creates a self-signed certificate for this PC's
        name, domain name, and IP addresses. Browsers show a warning unless you trust it on the
        device.
      </li>
      <li>
        <strong>Import from a file</strong>: imports a PFX (.pfx / .p12) or PEM (.pem / .crt / .cer)
        certificate with its private key. A certificate issued for your domain name avoids the
        warning.
      </li>
    </ul>
    <p>
      The certificate and its private key are saved in the current user's Windows certificate store.
    </p>
  </div>
</template>
