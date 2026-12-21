// 多言語コンテンツの整合性検証スクリプト（npm run check:i18n / CI で実行）。
// 検証対象:
// - 全有効ロケールの辞書・ドキュメント Markdown・プライバシーポリシーの存在と過不足
// - frontmatter の必須項目
// - ::: figure <name> の存在確認、alt 必須、markers と items の件数一致、マスター（ja）との図版順一致
// - Markdown 内の内部リンク切れと言語プレフィックス直書きの禁止
// - マスター（ja）との ## 見出し数、外部 URL 集合、主要コードスパン集合の一致
// - UI 辞書のテンプレートプレースホルダー一致
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const srcDir = path.join(rootDir, 'src')
const MASTER_LOCALE = 'ja'

const STATIC_LOGICAL_PATHS = new Set([
  '/',
  '/download',
  '/faq',
  '/changelog',
  '/feedback',
  '/privacy',
  '/docs',
])

const errors = []
const fail = (msg) => errors.push(msg)

function readText(filePath) {
  return readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n')
}

function parseLocales() {
  const source = readText(path.join(srcDir, 'i18n', 'locales.ts'))
  const match = /export const LOCALES = \[([^\]]+)\]/.exec(source)
  if (!match?.[1]) throw new Error('LOCALES definition not found in src/i18n/locales.ts')
  return [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
}

function parseKnownSlugs() {
  const source = readText(path.join(srcDir, 'i18n', 'locales.ts'))
  return [...source.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
}

function parseDocSlugs() {
  const source = readText(path.join(srcDir, 'docs', 'pages.ts'))
  return [...source.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
}

function parseFigureRegistry() {
  const source = readText(path.join(srcDir, 'docs', 'figures.ts'))
  const registry = new Map()
  const entryRe = /^\s{2}'([^']+)':\s*\{([\s\S]*?)^\s{2}\},/gm
  let match = entryRe.exec(source)
  while (match !== null) {
    const name = match[1]
    const body = match[2] ?? ''
    const markersMatch = /markers:\s*\[([\s\S]*?)\]/.exec(body)
    const markerCount = markersMatch?.[1] ? [...markersMatch[1].matchAll(/\{[^}]+\}/g)].length : 0
    registry.set(name, markerCount)
    match = entryRe.exec(source)
  }
  return registry
}

function unquoteYaml(raw) {
  const trimmed = raw.trim()
  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'")
  }
  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\')
  }
  return trimmed
}

function parseFrontmatter(content) {
  if (!content.startsWith('---\n')) return { data: {}, body: content }
  const end = content.indexOf('\n---\n', 4)
  if (end === -1) return { data: {}, body: content }
  const rawMeta = content.slice(4, end)
  const data = {}
  for (const line of rawMeta.split('\n')) {
    const m = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line)
    if (m?.[1]) data[m[1]] = unquoteYaml(m[2] ?? '')
  }
  return { data, body: content.slice(end + 5) }
}

function parseMarkdownFeatures(fileLabel, body, figureRegistry, knownLocaleSlugs, validPaths) {
  const lines = body.split('\n')
  const figures = []
  let h2Count = 0

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? ''
    if (/^##\s+/.test(line)) h2Count++

    const figMatch = /^::: figure ([a-z0-9-]+)\s*$/.exec(line)
    if (figMatch?.[1]) {
      const name = figMatch[1]
      const block = []
      let closed = false
      for (i = i + 1; i < lines.length; i++) {
        const inner = lines[i] ?? ''
        if (/^:::\s*$/.test(inner)) {
          closed = true
          break
        }
        block.push(inner)
      }
      if (!closed) {
        fail(`${fileLabel}: unclosed "::: figure ${name}"`)
        continue
      }
      let alt = ''
      const items = []
      let inItems = false
      for (const bl of block) {
        const trimmed = bl.trim()
        if (!trimmed) continue
        if (inItems && trimmed.startsWith('- ')) {
          items.push(unquoteYaml(trimmed.slice(2)))
          continue
        }
        inItems = false
        if (trimmed.startsWith('alt:')) {
          alt = unquoteYaml(trimmed.slice(4))
        } else if (trimmed === 'items:') {
          inItems = true
        }
      }
      if (!figureRegistry.has(name)) {
        fail(`${fileLabel}: unknown figure "${name}" (not in src/docs/figures.ts)`)
      } else {
        const expectedMarkers = figureRegistry.get(name)
        if (items.length !== expectedMarkers) {
          fail(
            `${fileLabel}: figure "${name}" has ${items.length} items, expected ${expectedMarkers} (markers in figures.ts)`,
          )
        }
      }
      if (!alt.trim()) {
        fail(`${fileLabel}: figure "${name}" is missing non-empty alt`)
      }
      figures.push(name)
      continue
    }

    if (/^::: note\s*$/.test(line)) {
      let closed = false
      for (i = i + 1; i < lines.length; i++) {
        if (/^:::\s*$/.test(lines[i] ?? '')) {
          closed = true
          break
        }
      }
      if (!closed) {
        fail(`${fileLabel}: unclosed "::: note"`)
      }
    }
  }

  // Markdown リンク検証（内部リンク・外部 URL）
  const externalUrls = new Set()
  const linkRe = /\[[^\]]*\]\(([^)\s]+)\)/g
  let lm = linkRe.exec(body)
  while (lm !== null) {
    const href = lm[1] ?? ''
    if (/^https?:\/\//.test(href)) {
      externalUrls.add(href)
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const cleanPath = href.split(/[?#]/, 1)[0] ?? '/'
      const firstSeg = cleanPath.split('/')[1]?.toLowerCase() ?? ''
      if (knownLocaleSlugs.has(firstSeg)) {
        fail(`${fileLabel}: internal link must not include locale prefix: "${href}"`)
      }
      if (!validPaths.has(cleanPath)) {
        fail(`${fileLabel}: broken internal link: "${href}"`)
      }
    }
    lm = linkRe.exec(body)
  }

  // 言語に依存しない技術トークン（prop.*, meta.*, {placeholder}, --base* 等）
  // `--base=<パス>` / `--base=<path>` のように山括弧の説明語だけ訳されるトークンは `<...>` に正規化して比較する
  const techTokens = new Set()
  for (const m of body.matchAll(/`([^`]+)`/g)) {
    const token = (m[1] ?? '').trim()
    if (
      /^(prop|meta)\.[A-Za-z]+/.test(token) ||
      /^\{[a-z]+\}$/.test(token) ||
      /^(--base|\/base:|%AppData%|MediaDeck\.exe)/.test(token) ||
      /^[A-Z][A-Za-z]+$/.test(token)
    ) {
      techTokens.add(token.replace(/<[^>]+>/g, '<...>'))
    }
  }

  return { figures, h2Count, externalUrls, techTokens }
}

function compareSets(fileLabel, label, expected, actual) {
  for (const item of expected) {
    if (!actual.has(item)) {
      fail(`${fileLabel}: missing ${label} present in ${MASTER_LOCALE}: ${item}`)
    }
  }
  for (const item of actual) {
    if (!expected.has(item)) {
      fail(`${fileLabel}: unexpected ${label} not in ${MASTER_LOCALE}: ${item}`)
    }
  }
}

function checkLocaleDictionaries(locales) {
  const placeholderChecks = [
    { file: 'common.ts', tokens: ['{license}'] },
    { file: 'home.ts', tokens: ['{commons}', '{credits}'] },
  ]

  for (const locale of locales) {
    const dir = path.join(srcDir, 'i18n', 'locales', locale)
    const indexPath = path.join(dir, 'index.ts')
    if (!existsSync(indexPath)) {
      fail(`Missing UI dictionary entry: src/i18n/locales/${locale}/index.ts`)
      continue
    }

    for (const check of placeholderChecks) {
      const target = path.join(dir, check.file)
      if (!existsSync(target)) {
        fail(`Missing UI dictionary file: src/i18n/locales/${locale}/${check.file}`)
        continue
      }
      const content = readText(target)
      for (const token of check.tokens) {
        if (!content.includes(token)) {
          fail(`src/i18n/locales/${locale}/${check.file}: missing placeholder "${token}"`)
        }
      }
    }
  }
}

function main() {
  const locales = parseLocales()
  const knownLocaleSlugs = new Set(parseKnownSlugs())
  const docSlugs = parseDocSlugs()
  const figureRegistry = parseFigureRegistry()

  const validPaths = new Set([...STATIC_LOGICAL_PATHS, ...docSlugs.map((slug) => `/docs/${slug}`)])

  checkLocaleDictionaries(locales)

  // マスター言語の特徴を収集してから他言語と比較する
  const docFeatures = new Map()
  for (const locale of locales) {
    const docsDir = path.join(srcDir, 'content', 'docs', locale)
    if (!existsSync(docsDir)) {
      fail(`Missing docs directory: src/content/docs/${locale}`)
      continue
    }

    const expectedFiles = new Set(docSlugs.map((slug) => `${slug}.md`))
    for (const entry of readdirSync(docsDir)) {
      if (entry.endsWith('.md') && !expectedFiles.has(entry)) {
        fail(`Unexpected extra doc markdown: src/content/docs/${locale}/${entry}`)
      }
    }

    for (const slug of docSlugs) {
      const rel = `src/content/docs/${locale}/${slug}.md`
      const full = path.join(srcDir, 'content', 'docs', locale, `${slug}.md`)
      if (!existsSync(full)) {
        fail(`Missing doc markdown: ${rel}`)
        continue
      }
      const { data, body } = parseFrontmatter(readText(full))
      if (!data.title?.trim()) fail(`${rel}: missing frontmatter "title"`)
      if (!data.description?.trim()) fail(`${rel}: missing frontmatter "description"`)
      docFeatures.set(
        `${locale}:${slug}`,
        parseMarkdownFeatures(rel, body, figureRegistry, knownLocaleSlugs, validPaths),
      )
    }

    // プライバシーポリシー検証
    const privacyRel = `src/content/pages/${locale}/privacy.md`
    const privacyFull = path.join(srcDir, 'content', 'pages', locale, 'privacy.md')
    if (!existsSync(privacyFull)) {
      fail(`Missing privacy markdown: ${privacyRel}`)
      continue
    }
    const { data, body } = parseFrontmatter(readText(privacyFull))
    for (const key of ['title', 'description', 'lead', 'lastUpdated']) {
      if (!data[key]?.trim()) fail(`${privacyRel}: missing frontmatter "${key}"`)
    }
    docFeatures.set(
      `${locale}:__privacy`,
      parseMarkdownFeatures(privacyRel, body, figureRegistry, knownLocaleSlugs, validPaths),
    )
  }

  // マスター言語（ja）と他言語の構成・リンク・技術トークン一致を確認
  const paritySlugs = [...docSlugs, '__privacy']
  for (const locale of locales) {
    if (locale === MASTER_LOCALE) continue
    for (const slug of paritySlugs) {
      const master = docFeatures.get(`${MASTER_LOCALE}:${slug}`)
      const current = docFeatures.get(`${locale}:${slug}`)
      if (!master || !current) continue
      const label =
        slug === '__privacy'
          ? `src/content/pages/${locale}/privacy.md`
          : `src/content/docs/${locale}/${slug}.md`

      if (master.h2Count !== current.h2Count) {
        fail(
          `${label}: heading (##) count mismatch (expected ${master.h2Count}, got ${current.h2Count})`,
        )
      }
      if (master.figures.join(',') !== current.figures.join(',')) {
        fail(
          `${label}: figure sequence mismatch (expected [${master.figures.join(', ')}], got [${current.figures.join(', ')}])`,
        )
      }
      compareSets(label, 'external URL', master.externalUrls, current.externalUrls)
      compareSets(label, 'technical code token', master.techTokens, current.techTokens)
    }
  }

  if (errors.length > 0) {
    console.error(`[check-i18n] ${errors.length} error(s) found:`)
    for (const err of errors) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  console.log(
    `[check-i18n] OK (${locales.length} locales: ${locales.join(', ')}, ${docSlugs.length} docs + privacy, ${figureRegistry.size} figures)`,
  )
}

main()
