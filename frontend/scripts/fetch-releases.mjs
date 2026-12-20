// GitHub Releases（xm-i/MediaDeck）の公開済みリリースを取得し、src/data/releases.json に保存する。
// `npm run build` の前（prebuild）に実行される。取得に失敗した場合は既存の JSON をそのまま使う（ビルドは止めない）。
// リリース本文は「### English」「### 日本語」の見出しで言語ごとに分け、Markdown を HTML にして保存する。
import { readFileSync, writeFileSync } from 'node:fs'
import MarkdownIt from 'markdown-it'

const REPO = 'xm-i/MediaDeck'
const OUTPUT = new URL('../src/data/releases.json', import.meta.url)
const SECTION_HEADINGS = { en: /^###\s+English\s*$/im, ja: /^###\s+日本語\s*$/im }

const md = new MarkdownIt({ html: false, linkify: true })

/** 「### English」〜次の「### 」までを取り出す */
function splitBody(body) {
  const result = {}
  for (const [lang, heading] of Object.entries(SECTION_HEADINGS)) {
    const match = heading.exec(body)
    if (!match) continue
    const rest = body.slice(match.index + match[0].length)
    const next = rest.search(/^###\s+/m)
    result[lang] = (next >= 0 ? rest.slice(0, next) : rest).trim()
  }
  if (!result.en && !result.ja) {
    // 見出しのない古いリリースは、かな・漢字を含めば日本語、それ以外は英語として扱う
    result[/[\u3040-\u30ff\u4e00-\u9fff]/.test(body) ? 'ja' : 'en'] = body.trim()
  }
  return result
}

/** 「####」を「###」に繰り上げてから HTML にする（ページ内では h3 として表示する） */
const render = (text) => (text ? md.render(text.replace(/^####\s/gm, '### ')) : '')

/** GitHub API から取得する。RELEASES_JSON にファイルパスを渡すと、API の応答を保存した JSON から読む（ネットワークなしで試す用） */
async function loadReleases() {
  if (process.env.RELEASES_JSON) {
    return JSON.parse(readFileSync(process.env.RELEASES_JSON, 'utf8'))
  }
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'mediadeck-site-build' }
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  const response = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { headers })
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} ${response.statusText}`)
  }
  return response.json()
}

async function main() {
  const releases = await loadReleases()
  const data = releases
    .filter((release) => !release.draft && !release.prerelease)
    .map((release) => {
      const sections = splitBody(release.body ?? '')
      return {
        tag: release.tag_name,
        name: release.name || release.tag_name,
        publishedAt: release.published_at,
        url: release.html_url,
        assets: release.assets.map((asset) => asset.name),
        bodyHtml: { en: render(sections.en), ja: render(sections.ja) },
      }
    })
  writeFileSync(OUTPUT, `${JSON.stringify(data, null, 2)}\n`)
  console.log(`[fetch-releases] ${data.length} releases -> src/data/releases.json`)
}

main().catch((error) => {
  console.warn(`[fetch-releases] 取得に失敗したため既存の releases.json を使います: ${error.message}`)
})
