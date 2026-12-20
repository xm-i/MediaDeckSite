<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { useLocale } from '@/i18n'
import { GITHUB_URL, LICENSE_URL, RELEASES_URL, XMI_URL } from '@/links'
import {
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
  canonicalUrl,
  documentTitle,
  findPageMeta,
  notFoundMeta,
} from '@/seo'
import './index.css'
import logoImage from './images/logo-48.png'

const route = useRoute()
const { locale, setLocale, applyPreferredLocale } = useLocale()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const t = computed(() =>
  locale.value === 'ja'
    ? {
        skipToContent: '本文へスキップ',
        mainNavLabel: 'メインナビゲーション',
        mobileNavLabel: 'モバイルナビゲーション',
        footerNavLabel: 'フッターナビゲーション',
        features: '機能',
        formats: '対応形式',
        docs: 'ドキュメント',
        docsFooter: 'ドキュメント',
        feedback: 'フィードバック',
        download: 'ダウンロード',
        releases: 'リリース',
        xmiFooter: 'xmi (他のプロダクト)',
        toggleMenu: 'メニューを開閉',
        switchLanguageLabel: '表示言語の切り替え',
        languageLabel: '表示言語',
        footerDesc: 'Windows 10 / 11 向けの高機能メディア管理アプリケーション',
        faq: 'よくある質問',
        changelog: '更新履歴',
        privacy: 'プライバシーポリシー',
        licensePrefix: 'MediaDeck は ',
        licenseSuffix: ' で公開しているフリーソフトウェアです。',
      }
    : {
        skipToContent: 'Skip to main content',
        mainNavLabel: 'Main navigation',
        mobileNavLabel: 'Mobile navigation',
        footerNavLabel: 'Footer navigation',
        features: 'Features',
        formats: 'Formats',
        docs: 'Docs',
        docsFooter: 'Documentation',
        feedback: 'Feedback',
        download: 'Download',
        releases: 'Releases',
        xmiFooter: 'xmi (More Products)',
        toggleMenu: 'Toggle menu',
        switchLanguageLabel: 'Switch language',
        languageLabel: 'Language',
        footerDesc: 'Advanced media management application for Windows 10 / 11',
        faq: 'FAQ',
        changelog: 'Changelog',
        privacy: 'Privacy',
        licensePrefix: 'MediaDeck is free software released under the ',
        licenseSuffix: '.',
      },
)

// ページごとの <title>・description・canonical・OGP（ビルド時の静的 HTML にも書き出される）
const pageMeta = computed(() => findPageMeta(route.path) ?? notFoundMeta)
const pageTitle = computed(() => documentTitle(pageMeta.value, locale.value, route.path))
const pageDescription = computed(() => pageMeta.value.description[locale.value])
const pageUrl = computed(() => canonicalUrl(route.path))

useHead({
  htmlAttrs: { lang: locale },
  title: pageTitle,
  meta: computed(() => [
    { name: 'description', content: pageDescription.value },
    ...(pageMeta.value.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: pageTitle.value },
    { property: 'og:description', content: pageDescription.value },
    { property: 'og:url', content: pageUrl.value },
    { property: 'og:image', content: `${SITE_URL}${OG_IMAGE_PATH}` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:locale', content: locale.value === 'ja' ? 'ja_JP' : 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]),
  link: computed(() => (pageMeta.value.noindex ? [] : [{ rel: 'canonical', href: pageUrl.value }])),
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 16
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    isMobileMenuOpen.value = false
  },
)

/** 本文（ページの h1、なければ main）にフォーカスを移す。スクリーンリーダーに新しいページを伝える */
const focusMain = (preventScroll = true) => {
  const main = document.getElementById('main')
  const target = main?.querySelector<HTMLElement>('h1') ?? main
  if (!target) return
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll })
}

// クライアント側でのページ遷移（パスが変わったとき）だけ本文へフォーカスを移す。同じページ内のアンカー移動では移さない
watch(
  () => route.path,
  async () => {
    await nextTick()
    // /#features のようにアンカー付きで別ページから来たときは、その見出しにフォーカスする
    const anchor = route.hash
      ? document.getElementById(decodeURIComponent(route.hash.slice(1)))
      : null
    if (anchor) {
      if (!anchor.hasAttribute('tabindex')) anchor.setAttribute('tabindex', '-1')
      anchor.focus({ preventScroll: true })
      return
    }
    focusMain()
  },
)

onMounted(() => {
  applyPreferredLocale()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="app-wrapper">
    <a class="skip-link" href="#main" @click.prevent="focusMain(false)">{{ t.skipToContent }}</a>
    <header :class="['site-header', { 'site-header-scrolled': isScrolled || isMobileMenuOpen }]">
      <div class="nav-content container">
        <router-link to="/" class="logo" @click="isMobileMenuOpen = false">
          <img :src="logoImage" alt="" class="logo-img" width="24" height="24" />
          <span class="logo-text">MediaDeck</span>
        </router-link>

        <nav class="nav-links" :aria-label="t.mainNavLabel">
          <router-link to="/#features" class="nav-link">{{ t.features }}</router-link>
          <router-link to="/#media" class="nav-link">{{ t.formats }}</router-link>
          <router-link
            to="/docs"
            :class="['nav-link', { 'is-active': route.path.startsWith('/docs') }]"
            :aria-current="route.path.startsWith('/docs') ? 'page' : undefined"
          >
            {{ t.docs }}
          </router-link>
          <router-link
            to="/feedback"
            :class="['nav-link', { 'is-active': route.path === '/feedback' }]"
          >
            {{ t.feedback }}
          </router-link>
          <a :href="XMI_URL" target="_blank" rel="noopener noreferrer" class="nav-link"> xmi </a>
          <div class="nav-divider" aria-hidden="true"></div>
          <div class="lang-switch" role="group" :aria-label="t.switchLanguageLabel">
            <svg
              class="lang-icon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
            <button
              type="button"
              :class="['lang-btn', { 'is-active': locale === 'ja' }]"
              lang="ja"
              aria-label="日本語"
              :aria-pressed="locale === 'ja'"
              @click="setLocale('ja')"
            >
              JA
            </button>
            <button
              type="button"
              :class="['lang-btn', { 'is-active': locale === 'en' }]"
              lang="en"
              aria-label="English"
              :aria-pressed="locale === 'en'"
              @click="setLocale('en')"
            >
              EN
            </button>
          </div>
          <a
            :href="GITHUB_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-secondary btn-sm"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
              />
            </svg>
            GitHub
          </a>
          <router-link to="/download" class="btn btn-primary btn-sm">{{ t.download }}</router-link>
        </nav>

        <button
          type="button"
          class="mobile-menu-btn"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-navigation-drawer"
          :aria-label="t.toggleMenu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg
            v-if="!isMobileMenuOpen"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <line x1="4" x2="20" y1="7" y2="7" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="17" y2="17" />
          </svg>
          <svg
            v-else
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <transition name="drawer-drop">
        <div v-if="isMobileMenuOpen" id="mobile-navigation-drawer" class="mobile-menu-panel">
          <nav class="container mobile-menu-inner" :aria-label="t.mobileNavLabel">
            <router-link to="/#features" class="mobile-nav-link" @click="isMobileMenuOpen = false">
              {{ t.features }}
            </router-link>
            <router-link to="/#media" class="mobile-nav-link" @click="isMobileMenuOpen = false">
              {{ t.formats }}
            </router-link>
            <router-link
              to="/docs"
              :class="['mobile-nav-link', { 'is-active': route.path.startsWith('/docs') }]"
              :aria-current="route.path.startsWith('/docs') ? 'page' : undefined"
              @click="isMobileMenuOpen = false"
            >
              {{ t.docs }}
            </router-link>
            <router-link
              to="/feedback"
              :class="['mobile-nav-link', { 'is-active': route.path === '/feedback' }]"
              @click="isMobileMenuOpen = false"
            >
              {{ t.feedback }}
            </router-link>
            <a
              :href="XMI_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="mobile-nav-link"
              @click="isMobileMenuOpen = false"
            >
              xmi
            </a>
            <div class="mobile-lang-row">
              <span class="mobile-lang-label">{{ t.languageLabel }}</span>
              <div class="mobile-lang-switch" role="group" :aria-label="t.switchLanguageLabel">
                <button
                  type="button"
                  :class="['mobile-lang-btn', { 'is-active': locale === 'ja' }]"
                  lang="ja"
                  aria-label="日本語"
                  :aria-pressed="locale === 'ja'"
                  @click="setLocale('ja')"
                >
                  日本語 (JA)
                </button>
                <button
                  type="button"
                  :class="['mobile-lang-btn', { 'is-active': locale === 'en' }]"
                  lang="en"
                  aria-label="English"
                  :aria-pressed="locale === 'en'"
                  @click="setLocale('en')"
                >
                  English (EN)
                </button>
              </div>
            </div>
            <div class="mobile-menu-actions">
              <a
                :href="GITHUB_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary btn-lg"
                @click="isMobileMenuOpen = false"
              >
                GitHub
              </a>
              <router-link
                to="/download"
                class="btn btn-primary btn-lg"
                @click="isMobileMenuOpen = false"
                >{{ t.download }}</router-link
              >
            </div>
          </nav>
        </div>
      </transition>
    </header>

    <router-view />

    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <div class="footer-title-row">
            <img :src="logoImage" alt="" class="footer-logo-img" width="20" height="20" />
            <span class="footer-name">MediaDeck</span>
          </div>
          <p class="footer-desc">
            {{ t.footerDesc }}
          </p>
        </div>

        <div class="footer-meta">
          <nav class="footer-links" :aria-label="t.footerNavLabel">
            <router-link to="/docs">{{ t.docsFooter }}</router-link>
            <router-link to="/feedback">{{ t.feedback }}</router-link>
            <router-link to="/faq">{{ t.faq }}</router-link>
            <router-link to="/changelog">{{ t.changelog }}</router-link>
            <router-link to="/privacy">{{ t.privacy }}</router-link>
            <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer"> GitHub </a>
            <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer">
              {{ t.releases }}
            </a>
            <a :href="XMI_URL" target="_blank" rel="noopener noreferrer">
              {{ t.xmiFooter }}
            </a>
          </nav>
          <p class="copyright">
            {{ t.licensePrefix
            }}<a :href="LICENSE_URL" target="_blank" rel="noopener noreferrer">GNU GPL v3.0</a
            >{{ t.licenseSuffix }}
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-wrapper {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 1100;
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  background-color: var(--bg-surface-elevated);
  color: var(--text-primary);
  font-weight: 600;
  box-shadow: var(--shadow-flyout);
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}

.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-height);
  z-index: 1000;
  background-color: var(--bg-header);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-subtle);
  transition:
    background-color 160ms var(--ease-out),
    border-color 160ms var(--ease-out);
}

.site-header-scrolled {
  border-bottom-color: var(--border-hover);
}

.nav-content {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--text-body);
  color: var(--text-primary);
  text-decoration: none;
  border-radius: var(--radius-xs);
}

.logo-img {
  width: 24px;
  height: 24px;
  object-fit: contain;
  display: block;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  padding: 6px 10px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition:
    color 140ms var(--ease-out),
    background-color 140ms var(--ease-out);
}

.nav-link:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.nav-link.is-active {
  color: var(--text-primary);
  background-color: var(--fill-pressed);
}

.nav-divider {
  width: 1px;
  height: 18px;
  background-color: var(--border-subtle);
  margin: 0 4px;
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  min-height: 32px;
  background-color: var(--bg-surface-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
}

.lang-icon {
  color: var(--text-muted);
  margin: 0 4px 0 6px;
  flex-shrink: 0;
}

.lang-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 26px;
  padding: 2px 8px;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-xs);
  cursor: pointer;
  user-select: none;
  transition:
    color 140ms var(--ease-out),
    background-color 140ms var(--ease-out),
    border-color 140ms var(--ease-out),
    transform 80ms var(--ease-out);
}

.lang-btn:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.lang-btn:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

.lang-btn:active {
  transform: scale(0.97);
}

.lang-btn.is-active {
  color: var(--accent-text);
  background-color: var(--accent-subtle);
  border-color: var(--accent-border);
}

.mobile-menu-btn {
  display: none;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  cursor: pointer;
  transition:
    background-color 140ms var(--ease-out),
    transform 80ms var(--ease-out);
}

.mobile-menu-btn:hover {
  background-color: var(--fill-pressed);
}

.mobile-menu-btn:active {
  transform: scale(0.97);
}

.mobile-menu-panel {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-flyout);
  transform-origin: top center;
}

.mobile-menu-inner {
  display: flex;
  flex-direction: column;
  padding-top: 12px;
  padding-bottom: 20px;
  gap: 4px;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 12px;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  transition:
    color 140ms var(--ease-out),
    background-color 140ms var(--ease-out);
}

.mobile-nav-link:hover,
.mobile-nav-link.is-active {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.mobile-lang-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  padding: 12px 12px 4px;
  border-top: 1px solid var(--border-subtle);
}

.mobile-lang-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-muted);
}

.mobile-lang-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.mobile-lang-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 8px 12px;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  user-select: none;
  transition:
    color 140ms var(--ease-out),
    background-color 140ms var(--ease-out),
    border-color 140ms var(--ease-out),
    transform 80ms var(--ease-out);
}

.mobile-lang-btn:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.mobile-lang-btn:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

.mobile-lang-btn:active {
  transform: scale(0.97);
}

.mobile-lang-btn.is-active {
  color: var(--accent-text);
  background-color: var(--accent-subtle);
  border-color: var(--accent-border);
  font-weight: 600;
}

.mobile-menu-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle);
}

.drawer-drop-enter-active,
.drawer-drop-leave-active {
  transition:
    opacity 180ms var(--ease-out),
    transform 180ms var(--ease-out);
}

.drawer-drop-enter-from,
.drawer-drop-leave-to {
  opacity: 0;
  transform: translateY(-6px) scaleY(0.98);
}

/* Footer */
.footer {
  margin-top: auto;
  padding: 40px 0;
  border-top: 1px solid var(--border-subtle);
  background-color: var(--bg-canvas);
}

.footer-inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
}

.footer-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.footer-logo-img {
  width: 20px;
  height: 20px;
  object-fit: contain;
  opacity: 0.75;
}

.footer-name {
  font-weight: 600;
  font-size: 0.9375rem;
  color: var(--text-primary);
}

.footer-desc {
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.footer-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 0.875rem;
}

.footer-links a {
  color: var(--text-secondary);
}

.footer-links a:hover {
  color: var(--text-primary);
}

.copyright a {
  color: var(--text-secondary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.copyright a:hover {
  color: var(--text-primary);
}

.copyright {
  color: var(--text-muted);
  font-size: 0.8125rem;
}

@media (max-width: 980px) {
  .nav-links {
    gap: 4px;
  }

  .nav-link {
    padding: 6px 8px;
    font-size: 0.8125rem;
  }

  .nav-divider {
    margin: 0 2px;
  }
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .mobile-menu-btn {
    display: inline-flex;
  }

  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-meta {
    align-items: flex-start;
  }

  .footer-links {
    gap: 16px;
  }
}

@media (min-width: 769px) {
  .mobile-menu-panel {
    display: none;
  }
}
</style>
