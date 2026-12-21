import { renameSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { imagetools } from 'vite-imagetools'
// ssgOptions の型（vite の UserConfig への拡張）を読み込む
import type {} from 'vite-ssg'
import { docsMarkdown } from './plugins/vite-plugin-docs-markdown.ts'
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

/** 404 ページを dist/404.html に置く（vite-ssg は dist/404/index.html に書き出す） */
function moveNotFoundPage(): void {
  renameSync(`${distDir}/404/index.html`, `${distDir}/404.html`)
  rmSync(`${distDir}/404`, { recursive: true })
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
  plugins: [docsMarkdown(), vue({ include: [/\.vue$/, /\.md$/] }), vueDevTools(), imagetools()],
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
    includedRoutes: (paths) => [
      ...new Set(paths.filter((path) => !path.includes(':'))),
      '/404',
    ],
    onFinished() {
      moveNotFoundPage()
      writeSitemap()
    },
  },
})
