import releasesJson from './releases.json'

/** GitHub Releases の公開済みリリース（scripts/fetch-releases.mjs がビルド前に releases.json を更新する） */
export interface Release {
  tag: string
  name: string
  publishedAt: string
  url: string
  assets: string[]
  bodyHtml: {
    en: string
    ja: string
  }
}

export const releases: Release[] = releasesJson

export const latestRelease: Release | undefined = releases[0]

/**
 * 公開日を表示言語の書き方にする（例: ja「2026年12月13日」、en「December 13, 2026」、de「13. Dezember 2026」）。
 * タイムゾーンは日本時間。`locale` には BCP-47 の言語タグを渡す。
 */
export function formatReleaseDate(iso: string, locale: string): string {
  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'Asia/Tokyo' })
  return formatter.format(new Date(iso))
}
