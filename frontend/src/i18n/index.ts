import { ref } from 'vue'

export type Locale = 'ja' | 'en'

const STORAGE_KEY = 'mediadeck-site-locale'

function isLocale(value: string | null): value is Locale {
  return value === 'ja' || value === 'en'
}

/** 静的 HTML（プリレンダリング）とハイドレート直後の言語 */
const PRERENDER_LOCALE: Locale = 'ja'

function resolvePreferredLocale(): Locale {
  if (typeof window === 'undefined') {
    return PRERENDER_LOCALE
  }

  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang')
    if (isLocale(paramLang)) {
      return paramLang
    }
  } catch {
    // Ignore malformed query string errors
  }

  try {
    const storedLang = window.localStorage.getItem(STORAGE_KEY)
    if (isLocale(storedLang)) {
      return storedLang
    }
  } catch {
    // Ignore storage access errors (e.g., private browsing)
  }

  const browserLang = (
    window.navigator.languages?.[0] ??
    window.navigator.language ??
    ''
  ).toLowerCase()
  return browserLang.startsWith('ja') ? 'ja' : 'en'
}

// 静的 HTML と同じ言語で始め、ハイドレート後に applyPreferredLocale() で利用者の言語に切り替える
// （最初から利用者の言語で描画すると、静的 HTML と食い違ってハイドレートが崩れる）
const locale = ref<Locale>(PRERENDER_LOCALE)

/** URL・保存した選択・ブラウザの言語から表示言語を決める。App のマウント後に 1 回呼ぶ */
function applyPreferredLocale(): void {
  locale.value = resolvePreferredLocale()
}

function setLocale(next: Locale): void {
  locale.value = next

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors
    }
  }
}

function toggleLocale(): void {
  setLocale(locale.value === 'ja' ? 'en' : 'ja')
}

export function useLocale() {
  return {
    locale,
    setLocale,
    applyPreferredLocale,
    toggleLocale,
  }
}
