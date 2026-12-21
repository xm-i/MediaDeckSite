// 多言語コンテンツの整合性検証スクリプト（npm run check:i18n / CI で実行）。
// 検証対象:
// - 全有効ロケールの辞書・ドキュメント Markdown・プライバシーポリシーの存在と過不足
// - frontmatter の必須項目
// - ::: figure <name> の存在確認、alt 必須、markers と items の件数一致、マスター（ja）との図版順一致
// - ::: diagram <name> の存在確認（src/docs/diagrams.ts）、alt 必須、キャプションの {version} を含めてマスター（ja）と順番が一致
// - Markdown 内の内部リンク切れと言語プレフィックス直書きの禁止
// - マスター（ja）との ## 見出し数、外部 URL 集合、主要コードスパン集合の一致
// - UI 辞書のテンプレートプレースホルダー一致
// - faq.ts の質問 ID 一致、home.ts の配列要素数（more / shotAlts）一致
// - ja 以外の言語でのひらがな・カタカナ混入チェック
// - Markdown の未エスケープ生 HTML タグ（<kbd> 以外）検出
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

function parseDiagramRegistry() {
  const source = readText(path.join(srcDir, 'docs', 'diagrams.ts'))
  const block = /export const docDiagrams = \{([\s\S]*?)\n\}/.exec(source)?.[1] ?? ''
  return new Set([...block.matchAll(/^\s{2}'([^']+)':/gm)].map((m) => m[1]))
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

function parseMarkdownFeatures(
  fileLabel,
  body,
  figureRegistry,
  diagramRegistry,
  knownLocaleSlugs,
  validPaths,
) {
  const lines = body.split('\n')
  const figures = []
  const diagrams = []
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

    const diagramMatch = /^::: diagram ([a-z0-9-]+)\s*$/.exec(line)
    if (diagramMatch?.[1]) {
      const name = diagramMatch[1]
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
        fail(`${fileLabel}: unclosed "::: diagram ${name}"`)
        continue
      }
      let alt = ''
      let caption = ''
      for (const bl of block) {
        const trimmed = bl.trim()
        if (trimmed.startsWith('alt:')) {
          alt = unquoteYaml(trimmed.slice(4))
        } else if (trimmed.startsWith('caption:')) {
          caption = unquoteYaml(trimmed.slice(8))
        }
      }
      if (!diagramRegistry.has(name)) {
        fail(`${fileLabel}: unknown diagram "${name}" (not in src/docs/diagrams.ts)`)
      }
      if (!alt.trim()) {
        fail(`${fileLabel}: diagram "${name}" is missing non-empty alt`)
      }
      diagrams.push(caption.includes('{version}') ? `${name}{version}` : name)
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

  // 未エスケープ生 HTML タグ検出（コードスパン外で <kbd> / </kbd> 以外を禁止）
  const withoutCode = body.replace(/`[^`]*`/g, '')
  const rawTagRe = /<\/?([A-Za-z][A-Za-z0-9-]*)(?:\s+[^>]*)?>/g
  let tm = rawTagRe.exec(withoutCode)
  while (tm !== null) {
    const tagName = (tm[1] ?? '').toLowerCase()
    if (tagName !== 'kbd') {
      fail(`${fileLabel}: unescaped raw HTML tag "${tm[0]}" (use &lt;...&gt; if literal text)`)
    }
    tm = rawTagRe.exec(withoutCode)
  }

  return { figures, diagrams, h2Count, externalUrls, techTokens }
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

const KANA_RE = /[\u3040-\u309f\u30a0-\u30ff]/

function checkNoKana(fileLabel, content) {
  const match = KANA_RE.exec(content)
  if (match) {
    const start = Math.max(0, match.index - 12)
    const snippet = content.slice(start, match.index + 16).replace(/\n/g, ' ')
    fail(`${fileLabel}: unexpected Japanese kana found near "${snippet}"`)
  }
}

function countStringsInArrayLiteral(arrayBody) {
  let count = 0
  let i = 0
  while (i < arrayBody.length) {
    const ch = arrayBody[i]
    if (ch === "'" || ch === '"') {
      count++
      const quote = ch
      i++
      while (i < arrayBody.length) {
        if (arrayBody[i] === '\\') {
          i += 2
          continue
        }
        if (arrayBody[i] === quote) {
          i++
          break
        }
        i++
      }
      continue
    }
    i++
  }
  return count
}

function extractBalanced(source, openIndex, openChar, closeChar) {
  let depth = 0
  let i = openIndex
  while (i < source.length) {
    const ch = source[i]
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch
      i++
      while (i < source.length) {
        if (source[i] === '\\') {
          i += 2
          continue
        }
        if (source[i] === quote) {
          i++
          break
        }
        i++
      }
      continue
    }
    if (ch === openChar) depth++
    else if (ch === closeChar) {
      depth--
      if (depth === 0) return source.slice(openIndex + 1, i)
    }
    i++
  }
  return null
}

function parseFaqIds(content) {
  return [...content.matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1])
}

function parseHomeCounts(content) {
  const moreIdx = content.indexOf('more: [')
  let moreCount = -1
  if (moreIdx >= 0) {
    const arrStart = content.indexOf('[', moreIdx)
    const arrBody = extractBalanced(content, arrStart, '[', ']')
    if (arrBody !== null) {
      // Depth-1 `{` を数える
      let depth = 0
      let objects = 0
      let i = 0
      while (i < arrBody.length) {
        const ch = arrBody[i]
        if (ch === "'" || ch === '"' || ch === '`') {
          const quote = ch
          i++
          while (i < arrBody.length) {
            if (arrBody[i] === '\\') {
              i += 2
              continue
            }
            if (arrBody[i] === quote) {
              i++
              break
            }
            i++
          }
          continue
        }
        if (ch === '{') {
          if (depth === 0) objects++
          depth++
        } else if (ch === '}') {
          depth--
        }
        i++
      }
      moreCount = objects
    }
  }

  const shotAltCounts = {}
  const showcaseKeys = ['search', 'tags', 'map', 'views', 'web-viewer', 'tidy']
  for (const key of showcaseKeys) {
    const re = new RegExp(`(?:^|\\s)(?:'${key}'|${key}):\\s*\\{`, 'm')
    const match = re.exec(content)
    if (!match) {
      shotAltCounts[key] = -1
      continue
    }
    const objStart = content.indexOf('{', match.index)
    const objBody = extractBalanced(content, objStart, '{', '}')
    if (objBody === null) {
      shotAltCounts[key] = -1
      continue
    }
    const saMatch = /shotAlts:\s*\[/.exec(objBody)
    if (!saMatch) {
      shotAltCounts[key] = -1
      continue
    }
    const arrStart = saMatch.index + saMatch[0].length - 1
    const arrBody = extractBalanced(objBody, arrStart, '[', ']')
    shotAltCounts[key] = arrBody === null ? -1 : countStringsInArrayLiteral(arrBody)
  }

  return { moreCount, shotAltCounts }
}

function checkLocaleDictionaries(locales) {
  const placeholderChecks = [
    { file: 'common.ts', tokens: ['{license}'] },
    { file: 'home.ts', tokens: ['{commons}', '{credits}'] },
  ]
  const requiredFiles = [
    'common.ts',
    'home.ts',
    'download.ts',
    'faq.ts',
    'feedback.ts',
    'changelog.ts',
    'seo.ts',
    'index.ts',
  ]

  const faqIdsByLocale = new Map()
  const homeCountsByLocale = new Map()

  for (const locale of locales) {
    const dir = path.join(srcDir, 'i18n', 'locales', locale)
    const indexPath = path.join(dir, 'index.ts')
    if (!existsSync(indexPath)) {
      fail(`Missing UI dictionary entry: src/i18n/locales/${locale}/index.ts`)
      continue
    }

    for (const file of requiredFiles) {
      const target = path.join(dir, file)
      if (!existsSync(target)) {
        fail(`Missing UI dictionary file: src/i18n/locales/${locale}/${file}`)
        continue
      }
      const content = readText(target)
      if (locale !== MASTER_LOCALE) {
        checkNoKana(`src/i18n/locales/${locale}/${file}`, content)
      }
      if (file === 'faq.ts') {
        faqIdsByLocale.set(locale, parseFaqIds(content))
      } else if (file === 'home.ts') {
        homeCountsByLocale.set(locale, parseHomeCounts(content))
      }
    }

    for (const check of placeholderChecks) {
      const target = path.join(dir, check.file)
      if (!existsSync(target)) continue
      const content = readText(target)
      for (const token of check.tokens) {
        if (!content.includes(token)) {
          fail(`src/i18n/locales/${locale}/${check.file}: missing placeholder "${token}"`)
        }
      }
    }
  }

  const masterFaqIds = faqIdsByLocale.get(MASTER_LOCALE) ?? []
  const masterHome = homeCountsByLocale.get(MASTER_LOCALE)
  for (const locale of locales) {
    if (locale === MASTER_LOCALE) continue
    const faqIds = faqIdsByLocale.get(locale)
    if (faqIds && faqIds.join(',') !== masterFaqIds.join(',')) {
      fail(
        `src/i18n/locales/${locale}/faq.ts: question ID sequence mismatch (expected [${masterFaqIds.join(', ')}], got [${faqIds.join(', ')}])`,
      )
    }
    const home = homeCountsByLocale.get(locale)
    if (home && masterHome) {
      if (home.moreCount !== masterHome.moreCount) {
        fail(
          `src/i18n/locales/${locale}/home.ts: "more" length mismatch (expected ${masterHome.moreCount}, got ${home.moreCount})`,
        )
      }
      for (const [key, expected] of Object.entries(masterHome.shotAltCounts)) {
        const actual = home.shotAltCounts[key]
        if (actual !== expected) {
          fail(
            `src/i18n/locales/${locale}/home.ts: showcases.${key}.shotAlts length mismatch (expected ${expected}, got ${actual})`,
          )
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
  const diagramRegistry = parseDiagramRegistry()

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
      const fullText = readText(full)
      if (locale !== MASTER_LOCALE) {
        checkNoKana(rel, fullText)
      }
      const { data, body } = parseFrontmatter(fullText)
      if (!data.title?.trim()) fail(`${rel}: missing frontmatter "title"`)
      if (!data.description?.trim()) fail(`${rel}: missing frontmatter "description"`)
      docFeatures.set(
        `${locale}:${slug}`,
        parseMarkdownFeatures(
          rel,
          body,
          figureRegistry,
          diagramRegistry,
          knownLocaleSlugs,
          validPaths,
        ),
      )
    }

    // プライバシーポリシー検証
    const privacyRel = `src/content/pages/${locale}/privacy.md`
    const privacyFull = path.join(srcDir, 'content', 'pages', locale, 'privacy.md')
    if (!existsSync(privacyFull)) {
      fail(`Missing privacy markdown: ${privacyRel}`)
      continue
    }
    const privacyText = readText(privacyFull)
    if (locale !== MASTER_LOCALE) {
      checkNoKana(privacyRel, privacyText)
    }
    const { data, body } = parseFrontmatter(privacyText)
    for (const key of ['title', 'description', 'lead', 'lastUpdated']) {
      if (!data[key]?.trim()) fail(`${privacyRel}: missing frontmatter "${key}"`)
    }
    docFeatures.set(
      `${locale}:__privacy`,
      parseMarkdownFeatures(
        privacyRel,
        body,
        figureRegistry,
        diagramRegistry,
        knownLocaleSlugs,
        validPaths,
      ),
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
      if (master.diagrams.join(',') !== current.diagrams.join(',')) {
        fail(
          `${label}: diagram sequence mismatch (expected [${master.diagrams.join(', ')}], got [${current.diagrams.join(', ')}])`,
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
