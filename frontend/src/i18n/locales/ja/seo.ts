import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | Windows 用のメディア管理アプリ',
      description:
        'MediaDeck は Windows 用の無料・オープンソースのメディア管理アプリです。写真・動画・PDF・アーカイブをひとつのライブラリで扱い、タグと条件検索で数万件からすぐに探せます。',
    },
    '/download': {
      title: 'ダウンロード',
      description:
        'MediaDeck を Microsoft Store またはポータブル版（zip）でダウンロード。Windows 10 (1809) 以降 / Windows 11、x64・ARM64 対応、無料。',
    },
    '/faq': {
      title: 'よくある質問',
      description:
        'MediaDeck のよくある質問。料金、Store 版とポータブル版の違い、ライブラリの保存場所とバックアップ、対応形式など。',
    },
    '/changelog': {
      title: '更新履歴',
      description: 'MediaDeck の各バージョンで追加・変更された内容。',
    },
    '/feedback': {
      title: 'フィードバック',
      description: '不具合の報告、機能のご要望、導入前のご質問を MediaDeck の開発者に送れます。',
    },
  },
  notFound: {
    title: 'ページが見つかりません',
    description:
      'MediaDeck は Windows 用の無料・オープンソースのメディア管理アプリです。写真・動画・PDF・アーカイブをひとつのライブラリで扱い、タグと条件検索で数万件からすぐに探せます。',
  },
  docsTitleSuffix: 'ドキュメント',
}

export default seo
