import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { DEFAULT_LOCALE, ensureLocaleLoaded, isLocale, stripLocalePrefix } from './i18n'
import { routes, scrollBehavior } from './router'

// ビルド時に各言語のルートを静的 HTML として書き出し（vite-ssg）、ブラウザではそのままハイドレートする
export const createApp = ViteSSG(
  App,
  { routes, scrollBehavior, base: import.meta.env.BASE_URL },
  ({ router }) => {
    router.beforeEach(async (to) => {
      const metaLocale = to.meta.locale
      const targetLocale =
        typeof metaLocale === 'string' && isLocale(metaLocale)
          ? metaLocale
          : (stripLocalePrefix(to.path).locale ?? DEFAULT_LOCALE)
      await ensureLocaleLoaded(targetLocale)
    })
  },
)
