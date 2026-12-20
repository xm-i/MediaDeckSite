/** サイト内で使う外部リンク（変更はここだけで済むようにまとめる） */
export const GITHUB_URL = 'https://github.com/xm-i/MediaDeck'
export const RELEASES_URL = `${GITHUB_URL}/releases`
export const ISSUES_URL = `${GITHUB_URL}/issues`
export const LICENSE_URL = `${GITHUB_URL}/blob/develop/LICENSE`
export const STORE_URL = 'https://apps.microsoft.com/detail/9p4g7d3p2xm4'
export const XMI_URL = 'https://www.xm-i.net/'

/** ポータブル版 zip（v1.2.0 以降はファイル名に版を含まないので latest で直接指せる） */
export const PORTABLE_ZIP_URL = {
  x64: `${RELEASES_URL}/latest/download/MediaDeck-win-x64-Portable.zip`,
  arm64: `${RELEASES_URL}/latest/download/MediaDeck-win-arm64-Portable.zip`,
} as const

/** 画面写真に写っているサンプル写真・動画（Wikimedia Commons）の作者とライセンスの一覧 */
export const SAMPLE_CREDITS_URL =
  'https://raw.githubusercontent.com/wiki/xm-i/MediaDeck/images/credits.csv'
export const WIKIMEDIA_COMMONS_URL = 'https://commons.wikimedia.org/'
