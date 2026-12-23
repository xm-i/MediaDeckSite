import { renameSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { imagetools } from 'vite-imagetools'
// ssgOptions の型（vite の UserConfig への拡張）を読み込む
import type {} from 'vite-ssg'
import { docsMarkdown } from './plugins/vite-plugin-docs-markdown.ts'
import { erDiagram } from './plugins/vite-plugin-er-diagram.ts'
import {
  DEFAULT_LOCALE,
  LOCALE_CONFIGS,
  LOCALE_LIST,
  localePath,
  stripLocalePrefix,
} from './src/i18n/locales.ts'

const distDir = fileURLToPath(new URL('./dist', import.meta.url))

const SITE_URL = 'https://mediadeck.xm-i.net'

/** sitemap に載せる論理パスごとの存在言語 */
const sitemapEntries = new Map<string, Set<string>>()

/** 404 ページの書き出し元（プレフィックスなしと各言語） */
const notFoundRoutes = ['/404', ...LOCALE_LIST.map((config) => `/${config.slug}/404`)]

/** 404 ページを dist/404.html・dist/<lang>/404.html に置く（vite-ssg は <パス>/index.html に書き出す） */
function moveNotFoundPages(): void {
  for (const route of notFoundRoutes) {
    renameSync(`${distDir}${route}/index.html`, `${distDir}${route}.html`)
    rmSync(`${distDir}${route}`, { recursive: true })
  }
}

/** hreflang（xhtml:link）付きの sitemap.xml を書き出す */
function writeSitemap(): void {
  const logicalPaths = [...sitemapEntries.keys()].sort()
  const blocks: string[] = []

  for (const logical of logicalPaths) {
    const alternates = LOCALE_LIST.map(
      (config) =>
        `    <xhtml:link rel="alternate" hreflang="${config.bcp47}" href="${SITE_URL}${localePath(config.code, logical)}"/>`,
    )
    alternates.push(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${localePath(DEFAULT_LOCALE, logical)}"/>`,
    )
    const linksBlock = alternates.join('\n')

    for (const config of LOCALE_LIST) {
      const loc = `${SITE_URL}${localePath(config.code, logical)}`
      blocks.push(`  <url>\n    <loc>${loc}</loc>\n${linksBlock}\n  </url>`)
    }
  }

  writeFileSync(
    `${distDir}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${blocks.join('\n')}\n</urlset>\n`,
  )
}

// https://vite.dev/config/
export default defineConfig({
  // docsMarkdown は vue() より前に動かして .md を Vue SFC へ変換する
  // imagetools: 画面写真を幅違いの WebP に変換する（components/AppScreenshot.vue）
  // erDiagram: ドキュメントの ER 図（*.mmd?er-diagram）をビルド時に SVG 化する（components/DocDiagram.vue）
  plugins: [docsMarkdown(), erDiagram(), vue({ include: [/\.vue$/, /\.md$/] }), vueDevTools(), imagetools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    // 配布する JS に含まれるライブラリ（vue など）の著作権表示とライセンス文を /licenses.txt に書き出し、
    // 入口の JS にその場所を書く（MIT などは、コピーに著作権表示とライセンス文を含めることが条件のため）
    license: { fileName: 'licenses.txt' },
    rolldownOptions: {
      output: {
        postBanner: (chunk) =>
          chunk.isEntry ? `/* Licenses of bundled libraries: ${SITE_URL}/licenses.txt */` : '',
      },
    },
  },
  ssgOptions: {
    script: 'async',
    formatting: 'none',
    dirStyle: 'nested',
    onPageRendered(route, html) {
      // canonical が自分自身の正規言語ページだけを sitemap に載せる（入口リダイレクトと 404 は除く）
      const normalized = route.length > 1 ? route.replace(/\/+$/, '') : route
      if (html.includes(`<link rel="canonical" href="${SITE_URL}${normalized}">`)) {
        const { locale, path: logical } = stripLocalePrefix(normalized)
        if (locale) {
          const set = sitemapEntries.get(logical) ?? new Set<string>()
          set.add(LOCALE_CONFIGS[locale].bcp47)
          sitemapEntries.set(logical, set)
        }
      }
      return html
    },
    // 動的ルートは書き出されないので、404 ページ用にどのルートにも当たらないパスを足す
    // （言語プレフィックス付きの 404 は、その言語の文言で書き出してサーバーが出し分ける）
    includedRoutes: (paths) => [
      ...new Set(paths.filter((path) => !path.includes(':'))),
      ...notFoundRoutes,
    ],
    onFinished() {
      moveNotFoundPages()
      writeSitemap()
    },
  },
})
