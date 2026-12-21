import { readFileSync } from 'node:fs'
import { renderMermaidSVG } from 'beautiful-mermaid'
import type { Plugin } from 'vite'

const QUERY = '?er-diagram'

/** 図の色（`src/index.css` の `--bg-surface` / `--text-primary` と同じ値） */
const THEME = {
  light: { bg: '#ffffff', fg: '#1a1a1a' },
  dark: { bg: '#242424', fg: '#ffffff' },
} as const

/** 図の文字（`src/index.css` の `--font-sans` / `--font-mono` と同じ並び） */
const FONT_SANS =
  "'Segoe UI Variable Text', 'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif"
const FONT_MONO = "'Cascadia Mono', Consolas, ui-monospace, SFMono-Regular, Menlo, monospace"

export interface RenderedDiagram {
  svg: string
  width: number
  height: number
}

/**
 * Mermaid の `erDiagram` を SVG 文字列にする。
 * - 実行時に Mermaid を読み込まないよう、ビルド時（Node 上）で描画する
 * - `<img>` で表示するので外部フォントの `@import` は外し、サイトと同じフォントの並びにする
 * - ライト／ダークは SVG 内の `prefers-color-scheme` で切り替える（サイトも OS の設定に追従する）
 */
export function renderErDiagram(source: string, id = 'diagram'): RenderedDiagram {
  const raw = renderMermaidSVG(source, { bg: THEME.light.bg, fg: THEME.light.fg })

  const viewBox = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(raw)
  if (!viewBox?.[1] || !viewBox[2]) {
    throw new Error(`[er-diagram] Could not read the size of ${id}`)
  }

  const themeCss = [
    `  svg { --bg: ${THEME.light.bg}; --fg: ${THEME.light.fg}; background: var(--bg); }`,
    // 型名などの薄い文字も読めるよう、既定（40%）より濃くする
    '  svg { --muted: color-mix(in srgb, var(--fg) 65%, var(--bg)); }',
    `  @media (prefers-color-scheme: dark) { svg { --bg: ${THEME.dark.bg}; --fg: ${THEME.dark.fg}; } }`,
  ].join('\n')

  let svg = raw
    // 外部フォントを読みに行かない
    .replace(/^\s*@import url\([^)]*\);\s*$/gm, '')
    .replace(/text \{ font-family:[^}]*\}/, `text { font-family: ${FONT_SANS}; }`)
    .replace(/\.mono \{ font-family:[^}]*\}/, `.mono { font-family: ${FONT_MONO}; }`)
    // 色はルートの style 属性ではなく、メディアクエリで切り替える
    .replace(/(<svg[^>]*?)\s+style="[^"]*"/, '$1')
    .replace('<style>', `<style>\n${themeCss}`)

  if (/@import|https?:\/\/(?!www\.w3\.org\/)/.test(svg)) {
    throw new Error(`[er-diagram] ${id} still refers to an external resource`)
  }
  if (/<script/i.test(svg)) {
    throw new Error(`[er-diagram] ${id} contains a script`)
  }
  svg = `${svg.trim()}\n`

  return {
    svg,
    width: Math.round(Number(viewBox[1])),
    height: Math.round(Number(viewBox[2])),
  }
}

/**
 * `import diagram from './schema.mmd?er-diagram'` で、ビルド時に SVG 化した ER 図の
 * `{ src, width, height }` を返す Vite プラグイン。
 * 本番ビルドでは SVG をアセットとして書き出し、開発サーバーでは data URL で返す。
 */
export function erDiagram(): Plugin {
  let isBuild = false

  return {
    name: 'mediadeck-er-diagram',
    enforce: 'pre',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    load(id) {
      if (!id.endsWith(`.mmd${QUERY}`)) return null
      const filePath = id.slice(0, -QUERY.length)
      this.addWatchFile(filePath)
      const { svg, width, height } = renderErDiagram(readFileSync(filePath, 'utf8'), filePath)

      if (isBuild) {
        const baseName = filePath.replace(/^.*[\\/]/, '').replace(/\.mmd$/, '')
        const ref = this.emitFile({ type: 'asset', name: `${baseName}.svg`, source: svg })
        return `export default { src: import.meta.ROLLUP_FILE_URL_${ref}, width: ${width}, height: ${height} }\n`
      }
      const src = `data:image/svg+xml,${encodeURIComponent(svg)}`
      return `export default ${JSON.stringify({ src, width, height })}\n`
    },
  }
}
