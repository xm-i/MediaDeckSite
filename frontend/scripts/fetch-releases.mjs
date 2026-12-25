// GitHub Releases（xm-i/MediaDeck）の公開済みリリースと、本体の言語ごとの CHANGELOG を取得し、
// src/data/releases.json（版・公開日など）と src/data/changelog/<言語>.json（更新内容の HTML）に保存する。
// `npm run build` の前（prebuild）に実行される。取得に失敗した場合は既存の JSON の内容をそのまま使う（ビルドは止めない）。
// - 英語は、リリース本文の「### English」の部分を使う。
// - 他の言語は、本体の docs/changelog/CHANGELOG.<言語>.md の「## vX.Y.Z」の節を使う。
//   日本語は、CHANGELOG にない版だけ、リリース本文の「### 日本語」の部分（v2.0.0 以前の本文にある）を使う。
// - その言語の更新内容がない版は、英語、日本語の順に代わりの本文を入れ、実際の言語を lang に書く（画面で注記を出す）。
// MEDIADECK_REPO_DIR に本体リポジトリのパスを渡すと、CHANGELOG を GitHub ではなくそのファイルから読む。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'

const REPO = 'xm-i/MediaDeck'
const LOCALES_SOURCE = new URL('../src/i18n/locales.ts', import.meta.url)
const RELEASES_OUTPUT = new URL('../src/data/releases.json', import.meta.url)
const changelogOutput = (locale) => new URL(`../src/data/changelog/${locale}.json`, import.meta.url)
const SECTION_HEADINGS = { en: /^###\s+English\s*$/im, ja: /^###\s+日本語\s*$/im }
const FALLBACK_LOCALES = ['en', 'ja']

const md = new MarkdownIt({ html: false, linkify: true })

function parseLocales() {
  const match = /export const LOCALES = \[([^\]]+)\]/.exec(readFileSync(LOCALES_SOURCE, 'utf8'))
  if (!match?.[1]) throw new Error('LOCALES definition not found in src/i18n/locales.ts')
  return [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
}

/** リリース本文を言語ごとに分ける（「### English」〜次の「### 」まで） */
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

/** 1 言語分の CHANGELOG を、版（vX.Y.Z）ごとの本文に分ける */
function splitChangelog(source) {
  const sections = source
    .replace(/\r\n/g, '\n')
    .split(/^##[ \t]+/m)
    .slice(1)
  return Object.fromEntries(
    sections
      .map((section) => {
        const [title = '', ...lines] = section.split('\n')
        return [title.trim(), lines.join('\n').trim()]
      })
      .filter(([title, text]) => /^v\d+\.\d+\.\d+$/.test(title) && text),
  )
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

/** 本体の CHANGELOG を読む。公開後の訳の直しも反映されるよう、タグではなく既定ブランチ（HEAD）を読む */
async function loadChangelog(locale) {
  const filePath = `docs/changelog/CHANGELOG.${locale}.md`
  if (process.env.MEDIADECK_REPO_DIR) {
    return readFileSync(path.join(process.env.MEDIADECK_REPO_DIR, filePath), 'utf8')
  }
  const response = await fetch(`https://raw.githubusercontent.com/${REPO}/HEAD/${filePath}`, {
    headers: { 'User-Agent': 'mediadeck-site-build' },
  })
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} (${filePath})`)
  }
  return response.text()
}

/** 前回保存した、その言語自身の更新内容（代わりに入れた他の言語の本文は除く） */
function loadSavedNotes(locale) {
  try {
    const saved = JSON.parse(readFileSync(changelogOutput(locale), 'utf8'))
    return Object.fromEntries(
      Object.entries(saved)
        .filter(([, note]) => note.lang === locale)
        .map(([tag, note]) => [tag, note.html]),
    )
  } catch {
    return {}
  }
}

/** その言語の更新内容を、版ごとの HTML で返す */
async function loadTranslatedNotes(locale) {
  try {
    const sections = splitChangelog(await loadChangelog(locale))
    return Object.fromEntries(Object.entries(sections).map(([tag, text]) => [tag, render(text)]))
  } catch (error) {
    console.warn(
      `[fetch-releases] ${locale} の CHANGELOG を取得できないため、前回の内容を使います: ${error.message}`,
    )
    return loadSavedNotes(locale)
  }
}

const writeJson = (url, data) => writeFileSync(url, `${JSON.stringify(data, null, 2)}\n`)

async function main() {
  const locales = parseLocales()
  const releases = (await loadReleases()).filter((release) => !release.draft && !release.prerelease)

  const notes = { en: {}, ja: {} }
  for (const release of releases) {
    const sections = splitBody(release.body ?? '')
    for (const locale of FALLBACK_LOCALES) {
      if (sections[locale]) notes[locale][release.tag_name] = render(sections[locale])
    }
  }
  await Promise.all(
    locales
      .filter((locale) => locale !== 'en')
      .map(async (locale) => {
        notes[locale] = { ...notes[locale], ...(await loadTranslatedNotes(locale)) }
      }),
  )

  writeJson(
    RELEASES_OUTPUT,
    releases.map((release) => ({
      tag: release.tag_name,
      name: release.name || release.tag_name,
      publishedAt: release.published_at,
      url: release.html_url,
      assets: release.assets.map((asset) => asset.name),
    })),
  )
  mkdirSync(new URL('.', changelogOutput('en')), { recursive: true })
  for (const locale of locales) {
    const entries = releases.flatMap(({ tag_name: tag }) => {
      const lang = [locale, ...FALLBACK_LOCALES].find((candidate) => notes[candidate][tag])
      return lang ? [[tag, { lang, html: notes[lang][tag] }]] : []
    })
    writeJson(changelogOutput(locale), Object.fromEntries(entries))
  }
  console.log(`[fetch-releases] ${releases.length} releases, ${locales.length} languages -> src/data/`)
}

main().catch((error) => {
  console.warn(`[fetch-releases] 取得に失敗したため既存の JSON を使います: ${error.message}`)
})
