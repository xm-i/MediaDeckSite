/// <reference types="vite/client" />

declare module '*.md' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module 'virtual:content-meta/*' {
  import type { ContentMeta } from '@/i18n/types'
  const contentMeta: ContentMeta
  export default contentMeta
}
