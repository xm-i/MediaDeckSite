import type { Component } from 'vue'
import type { Locale } from '@/i18n/locales'

const privacyModules = import.meta.glob<Component>('./pages/*/privacy.md', {
  import: 'default',
})

/** 指定言語のプライバシーポリシー Markdown コンポーネントを返すローダー */
export function loadPrivacyComponent(locale: Locale): () => Promise<Component> {
  const key = `./pages/${locale}/privacy.md`
  const loader = privacyModules[key]
  if (!loader) {
    throw new Error(`Missing privacy markdown: ${key}`)
  }
  return loader
}
