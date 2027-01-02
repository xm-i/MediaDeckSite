import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import type { Plugin, ViteDevServer } from 'vite'
import { ALL_LOCALE_CONFIGS, formatLocalePath, type KnownLocale } from '../src/i18n/locales.ts'

const VIRTUAL_PREFIX = 'virtual:content-meta/'
const RESOLVED_PREFIX = `\0${VIRTUAL_PREFIX}`
const CONTENT_PATH_RE = /\/src\/content\/(docs|pages)\/([^/]+)\/([^/]+)\.md$/

interface ParsedFigure {
  name: string
  alt: string
  caption: string
  items: string[]
}

/** YAML frontmatter の値（クォートあり・なし）を取り外す */
function unquoteYaml(raw: string): string {
  const trimmed = raw.trim()
  if (trimmed.length >= 2 && trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'")
  }
  if (trimmed.length >= 2 && trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\\\/g, '\\')
  }
  return trimmed
}

/** 先頭の `---` frontmatter と本文を分離する */
function parseFrontmatter(source: string): { data: Record<string, string>; body: string } {
  const normalized = source.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized }
  }
  const end = normalized.indexOf('\n---\n', 4)
  if (end === -1) {
    return { data: {}, body: normalized }
  }
  const rawMeta = normalized.slice(4, end)
  const body = normalized.slice(end + 5)
  const data: Record<string, string> = {}
  for (const line of rawMeta.split('\n')) {
    const match = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line)
    if (!match) continue
    const key = match[1]
    const value = match[2] ?? ''
    if (key) {
      data[key] = unquoteYaml(value)
    }
  }
  return { data, body }
}

/** `::: figure <name>` ブロック内の alt / caption / items をパースする */
function parseFigureBlock(name: string, lines: string[]): ParsedFigure {
  let alt = ''
  let caption = ''
  const items: string[] = []
  let inItems = false

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (inItems && trimmed.startsWith('- ')) {
      items.push(unquoteYaml(trimmed.slice(2)))
      continue
    }
    inItems = false
    if (trimmed.startsWith('alt:')) {
      alt = unquoteYaml(trimmed.slice(4))
    } else if (trimmed.startsWith('caption:')) {
      caption = unquoteYaml(trimmed.slice(8))
    } else if (trimmed === 'items:') {
      inItems = true
    } else {
      throw new Error(`[docs-markdown] Unknown line in figure "${name}": ${line}`)
    }
  }

  return { name, alt, caption, items }
}

/** HTML 文字列内の Vue 補間記号 `{{` / `}}` を実体参照へ逃がす */
function escapeVueMustaches(html: string): string {
  return html.replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;')
}

/** 内部リンクを `<router-link to="/<slug>...">` へ、外部リンクに target/rel を付与する markdown-it を作る */
function createMarkdownRenderer(locale: KnownLocale) {
  const md = new MarkdownIt({
    html: true,
    linkify: false,
    typographer: false,
  })
  const slug = ALL_LOCALE_CONFIGS[locale].slug

  md.core.ruler.push('mediadeck_links', (state) => {
    const usedHeadingIds = new Set<string>()
    for (let i = 0; i < state.tokens.length; i++) {
      const heading = state.tokens[i]
      if (
        !heading ||
        heading.type !== 'heading_open' ||
        (heading.tag !== 'h2' && heading.tag !== 'h3')
      ) {
        continue
      }
      const inline = state.tokens[i + 1]
      if (!inline || inline.type !== 'inline' || !inline.children) continue
      const text = inline.children
        .filter((c) => c.type === 'text' || c.type === 'code_inline')
        .map((c) => c.content)
        .join('')
        .trim()
      if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(text)) continue
      const base = text.toLowerCase()
      let candidate = base
      let suffix = 2
      while (usedHeadingIds.has(candidate)) {
        candidate = `${base}-${suffix++}`
      }
      usedHeadingIds.add(candidate)
      heading.attrSet('id', candidate)
    }

    for (const token of state.tokens) {
      if (token.type !== 'inline' || !token.children) continue
      const internalStack: boolean[] = []
      for (const child of token.children) {
        if (child.type === 'link_open') {
          const href = String(child.attrGet('href') ?? '')
          if (href.startsWith('/') && !href.startsWith('//')) {
            child.tag = 'router-link'
            child.attrSet('href', formatLocalePath(slug, href))
            const hrefIdx = child.attrIndex('href')
            const attrPair = hrefIdx >= 0 ? child.attrs?.[hrefIdx] : undefined
            if (attrPair) {
              attrPair[0] = 'to'
            }
            internalStack.push(true)
          } else if (/^https?:\/\//.test(href)) {
            child.attrSet('target', '_blank')
            child.attrSet('rel', 'noopener noreferrer')
            internalStack.push(false)
          } else {
            internalStack.push(false)
          }
        } else if (child.type === 'link_close') {
          const isInternal = internalStack.pop()
          if (isInternal) {
            child.tag = 'router-link'
          }
        }
      }
    }
  })

  return md
}

/** `::: figure` と `::: note` のカスタムブロックを展開しつつ Vue SFC 文字列へ変換する */
function compileMarkdownToSfc(source: string, locale: KnownLocale, id: string): string {
  const { body } = parseFrontmatter(source)
  const md = createMarkdownRenderer(locale)

  const lines = body.split('\n')
  const outLines: string[] = []
  const figures: ParsedFigure[] = []
  const diagrams: ParsedFigure[] = []
  const notes: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? ''
    const figMatch = /^::: figure ([a-z0-9-]+)\s*$/.exec(line)
    if (figMatch) {
      const figName = figMatch[1]
      if (!figName) throw new Error(`[docs-markdown] Invalid figure directive in ${id}`)
      const blockLines: string[] = []
      let closed = false
      for (i = i + 1; i < lines.length; i++) {
        const inner = lines[i] ?? ''
        if (/^:::\s*$/.test(inner)) {
          closed = true
          break
        }
        blockLines.push(inner)
      }
      if (!closed) {
        throw new Error(`[docs-markdown] Unclosed "::: figure ${figName}" in ${id}`)
      }
      const idx = figures.length
      figures.push(parseFigureBlock(figName, blockLines))
      outLines.push('', `<!--__DOC_FIGURE_${idx}__-->`, '')
      continue
    }

    const diagramMatch = /^::: diagram ([a-z0-9-]+)\s*$/.exec(line)
    if (diagramMatch) {
      const diagramName = diagramMatch[1]
      if (!diagramName) throw new Error(`[docs-markdown] Invalid diagram directive in ${id}`)
      const blockLines: string[] = []
      let closed = false
      for (i = i + 1; i < lines.length; i++) {
        const inner = lines[i] ?? ''
        if (/^:::\s*$/.test(inner)) {
          closed = true
          break
        }
        blockLines.push(inner)
      }
      if (!closed) {
        throw new Error(`[docs-markdown] Unclosed "::: diagram ${diagramName}" in ${id}`)
      }
      const parsed = parseFigureBlock(diagramName, blockLines)
      if (parsed.items.length > 0) {
        throw new Error(`[docs-markdown] "::: diagram ${diagramName}" does not take items in ${id}`)
      }
      const idx = diagrams.length
      diagrams.push(parsed)
      outLines.push('', `<!--__DOC_DIAGRAM_${idx}__-->`, '')
      continue
    }

    if (/^::: note\s*$/.test(line)) {
      const blockLines: string[] = []
      let closed = false
      for (i = i + 1; i < lines.length; i++) {
        const inner = lines[i] ?? ''
        if (/^:::\s*$/.test(inner)) {
          closed = true
          break
        }
        blockLines.push(inner)
      }
      if (!closed) {
        throw new Error(`[docs-markdown] Unclosed "::: note" in ${id}`)
      }
      const idx = notes.length
      notes.push(`<div class="note">\n${md.render(blockLines.join('\n'))}</div>`)
      outLines.push('', `<!--__DOC_NOTE_${idx}__-->`, '')
      continue
    }

    outLines.push(line)
  }

  let html = escapeVueMustaches(md.render(outLines.join('\n')))

  html = html.replace(/<!--__DOC_NOTE_(\d+)__-->/g, (_match, rawIdx: string) => {
    const noteHtml = notes[Number(rawIdx)] ?? ''
    return escapeVueMustaches(noteHtml)
  })

  html = html.replace(
    /<!--__DOC_FIGURE_(\d+)__-->/g,
    (_match, rawIdx: string) =>
      `<DocFigure :name="__fig${rawIdx}.name" :alt="__fig${rawIdx}.alt" :caption="__fig${rawIdx}.caption" :items="__fig${rawIdx}.items" />`,
  )

  html = html.replace(
    /<!--__DOC_DIAGRAM_(\d+)__-->/g,
    (_match, rawIdx: string) =>
      `<DocDiagram :name="__diagram${rawIdx}.name" :alt="__diagram${rawIdx}.alt" :caption="__diagram${rawIdx}.caption" />`,
  )

  const scriptLines: string[] = []
  if (figures.length > 0 || diagrams.length > 0) {
    scriptLines.push('<script setup lang="ts">')
    if (figures.length > 0) {
      scriptLines.push("import DocFigure from '@/components/DocFigure.vue'")
    }
    if (diagrams.length > 0) {
      scriptLines.push("import DocDiagram from '@/components/DocDiagram.vue'")
    }
    figures.forEach((fig, idx) => {
      scriptLines.push(`const __fig${idx} = ${JSON.stringify(fig)} as const`)
    })
    diagrams.forEach((diagram, idx) => {
      const { name, alt, caption } = diagram
      scriptLines.push(`const __diagram${idx} = ${JSON.stringify({ name, alt, caption })} as const`)
    })
    scriptLines.push('</script>')
    scriptLines.push('')
  }

  return `${scriptLines.join('\n')}<template>\n<div>\n${html}\n</div>\n</template>\n`
}

function isKnownLocale(value: string): value is KnownLocale {
  return Object.prototype.hasOwnProperty.call(ALL_LOCALE_CONFIGS, value)
}

function loadLocaleContentMeta(rootDir: string, locale: string) {
  const docsDir = path.join(rootDir, 'src', 'content', 'docs', locale)
  const docs: Record<string, { title: string; description: string }> = {}

  if (existsSync(docsDir)) {
    for (const entry of readdirSync(docsDir)) {
      if (!entry.endsWith('.md')) continue
      const slug = entry.slice(0, -3)
      const content = readFileSync(path.join(docsDir, entry), 'utf8')
      const { data } = parseFrontmatter(content)
      docs[slug] = {
        title: data.title ?? '',
        description: data.description ?? '',
      }
    }
  }

  const privacyPath = path.join(rootDir, 'src', 'content', 'pages', locale, 'privacy.md')
  let privacy = { title: '', description: '', lead: '', lastUpdated: '' }
  if (existsSync(privacyPath)) {
    const content = readFileSync(privacyPath, 'utf8')
    const { data } = parseFrontmatter(content)
    privacy = {
      title: data.title ?? '',
      description: data.description ?? '',
      lead: data.lead ?? '',
      lastUpdated: data.lastUpdated ?? '',
    }
  }

  return { docs, privacy }
}

/**
 * `src/content/(docs|pages)/<locale>/*.md` を Vue SFC へ変換し、
 * frontmatter を `virtual:content-meta/<locale>` として公開する Vite プラグイン。
 */
export function docsMarkdown(): Plugin {
  let rootDir = process.cwd()

  const invalidateContentMeta = (server: ViteDevServer, filePath: string) => {
    const normalized = filePath.replace(/\\/g, '/')
    const match = CONTENT_PATH_RE.exec(normalized)
    if (!match) return
    const locale = match[2]
    if (!locale) return
    const mod = server.moduleGraph.getModuleById(`${RESOLVED_PREFIX}${locale}`)
    if (mod) {
      server.moduleGraph.invalidateModule(mod)
    }
  }

  return {
    name: 'mediadeck-docs-markdown',
    enforce: 'pre',
    configResolved(config) {
      rootDir = config.root
    },
    resolveId(id) {
      if (id.startsWith(VIRTUAL_PREFIX)) {
        return `\0${id}`
      }
      return null
    },
    load(id) {
      if (!id.startsWith(RESOLVED_PREFIX)) return null
      const locale = id.slice(RESOLVED_PREFIX.length)
      const meta = loadLocaleContentMeta(rootDir, locale)
      return `export default ${JSON.stringify(meta)}\n`
    },
    transform(code, id) {
      // Vue が生成するサブリクエスト（?vue&type=script...）は変換しない
      if (id.includes('?')) return null
      const cleanId = id.replace(/\\/g, '/')
      const match = CONTENT_PATH_RE.exec(cleanId)
      if (!match) return null
      const rawLocale = match[2]
      if (!rawLocale || !isKnownLocale(rawLocale)) {
        throw new Error(`[docs-markdown] Unknown locale directory "${rawLocale}" in ${cleanId}`)
      }
      return {
        code: compileMarkdownToSfc(code, rawLocale, cleanId),
        map: null,
      }
    },
    configureServer(server) {
      server.watcher.on('change', (file) => invalidateContentMeta(server, file))
      server.watcher.on('add', (file) => invalidateContentMeta(server, file))
      server.watcher.on('unlink', (file) => invalidateContentMeta(server, file))
    },
  }
}
