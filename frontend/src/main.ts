import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router'

// ビルド時に各ルートを静的 HTML として書き出し（vite-ssg）、ブラウザではそのままハイドレートする
export const createApp = ViteSSG(App, { routes, scrollBehavior, base: import.meta.env.BASE_URL })
