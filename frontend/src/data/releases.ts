import type { Locale } from '@/i18n'
import releasesJson from './releases.json'

/** GitHub Releases の公開済みリリース（scripts/fetch-releases.mjs がビルド前に releases.json を更新する） */
export interface Release {
  tag: string
  name: string
  publishedAt: string
  url: string
  assets: string[]
  bodyHtml: Record<Locale, string>
}

export const releases: Release[] = releasesJson

export const latestRelease: Release | undefined = releases[0]

/** 公開日を「2026-12-13」の形にする（タイムゾーンは日本時間） */
export function formatReleaseDate(iso: string): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date(iso))
}
