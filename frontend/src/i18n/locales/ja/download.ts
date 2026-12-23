import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'ダウンロード',
  lead: 'MediaDeck は無料で使えます。Microsoft Store 版とポータブル版（zip）があり、機能は同じです。',
  latest: (version, date) => `最新版 ${version}（${date} 公開）`,
  changelog: '更新履歴',
  storeTitle: 'Microsoft Store 版',
  storeRecommended: 'おすすめ',
  storeButton: 'Microsoft Store で入手',
  storePoints: [
    'Store からインストールするだけで使えます',
    '更新は Store とアプリ内の更新通知から行えます',
    'アンインストールは Windows の「設定」→「アプリ」から',
  ],
  portableTitle: 'ポータブル版（zip）',
  portableX64: 'x64 版をダウンロード',
  portableArm64: 'ARM64 版をダウンロード',
  archHint:
    'ほとんどの PC は x64 版です。Snapdragon など ARM プロセッサーを搭載した PC では ARM64 版を選んでください。',
  portablePoints: [
    'インストールは不要です。zip を展開して MediaDeck.exe を起動します',
    '新しいバージョンが出るとアプリ内で通知され、そのまま更新できます',
    '起動時に --base オプションを付けると、ライブラリ（設定・データベース・サムネイル）の保存先を指定できます',
  ],
  smartScreenTitle: '「Windows によって PC が保護されました」と表示された場合',
  smartScreenBody:
    'ポータブル版はコード署名をしていないため、初回の起動時に Microsoft Defender SmartScreen の警告が出ることがあります。',
  smartScreenSteps: ['「詳細情報」をクリックします', '「実行」をクリックします'],
  requirementsTitle: '動作環境',
  requirements: [
    { label: 'OS', value: 'Windows 10 バージョン 1809 以降 / Windows 11' },
    { label: 'CPU', value: 'x64 または ARM64' },
    { label: '表示言語', value: '11 言語（アプリ内で切り替え、または OS に追従）' },
    { label: '料金', value: '無料（GNU GPL v3.0 のオープンソース）' },
  ],
  sourceTitle: 'ソースコード',
  sourceBody:
    'ソースコードは GitHub で公開しています。各バージョンのソースはリリースのタグから取得できます。',
  sourceLink: 'GitHub のリポジトリ',
  olderLink: '過去のリリース',
}

export default download
