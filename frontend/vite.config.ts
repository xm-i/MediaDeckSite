import { writeFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
// ssgOptions の型（vite の UserConfig への拡張）を読み込む
import type {} from 'vite-ssg'

const distDir = fileURLToPath(new URL('./dist', import.meta.url))

const SITE_URL = 'https://mediadeck.xm-i.net'

/** sitemap に載せるパス */
const renderedPaths = new Set<string>()

/** sitemap.xml を書き出す */
function writeSitemap(): void {
  const urls = [...renderedPaths]
    .sort()
    .map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
    .join('\n')
  writeFileSync(
    `${distDir}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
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
      // canonical が自分自身のページだけを載せる（/docs のようなリダイレクト元と noindex のページは除く）
      if (html.includes(`<link rel="canonical" href="${SITE_URL}${route}">`)) {
        renderedPaths.add(route)
      }
      return html
    },
    onFinished: writeSitemap,
  },
})
