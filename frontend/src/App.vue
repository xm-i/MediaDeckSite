<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useHead, type ResolvableLink } from '@unhead/vue'
import LanguageMenu from '@/components/LanguageMenu.vue'
import LocaleLink from '@/components/LocaleLink.vue'
import RichText from '@/components/RichText.vue'
import { stripLocalePrefix, useLocale } from '@/i18n'
import type { DocSlug } from '@/docs/pages'
import { GITHUB_URL, LICENSE_URL, RELEASES_URL, XMI_URL } from '@/links'
import { OG_IMAGE_PATH, SITE_NAME, SITE_URL, resolvePageSeo } from '@/seo'
import './index.css'
import logoImage from './images/logo-48.png'

const route = useRoute()
const { locale, localeConfig, messages } = useLocale()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const t = computed(() => messages.value.common)
const logicalPath = computed(() =>
  typeof route.meta.logicalPath === 'string'
    ? route.meta.logicalPath
    : stripLocalePrefix(route.path).path,
)

// ページごとの <title>・description・canonical・hreflang・OGP（ビルド時の静的 HTML にも書き出される）
const pageSeo = computed(() =>
  resolvePageSeo(messages.value, {
    locale: locale.value,
    logicalPath: logicalPath.value,
    docSlug: typeof route.meta.docSlug === 'string' ? (route.meta.docSlug as DocSlug) : undefined,
    isPrivacy: route.meta.isPrivacy === true,
    isRedirectEntry: route.meta.isRedirectEntry === true,
    isNotFound: route.meta.isNotFound === true,
  }),
)

useHead({
  htmlAttrs: { lang: computed(() => localeConfig.value.bcp47) },
  title: computed(() => pageSeo.value.title),
  meta: computed(() => [
    { name: 'description', content: pageSeo.value.description },
    ...(pageSeo.value.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: pageSeo.value.title },
    { property: 'og:description', content: pageSeo.value.description },
    { property: 'og:url', content: pageSeo.value.canonical || `${SITE_URL}${route.path}` },
    { property: 'og:image', content: `${SITE_URL}${OG_IMAGE_PATH}` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:locale', content: pageSeo.value.ogLocale },
    ...pageSeo.value.ogAlternateLocales.map((altLocale) => ({
      property: 'og:locale:alternate',
      content: altLocale,
    })),
    { name: 'twitter:card', content: 'summary_large_image' },
  ]),
  link: computed<ResolvableLink[]>(() => {
    const links: ResolvableLink[] = []

    if (!pageSeo.value.noindex) {
      links.push({ rel: 'canonical', href: pageSeo.value.canonical })
      for (const alt of pageSeo.value.alternates) {
        links.push({ rel: 'alternate', hreflang: alt.hreflang, href: alt.href })
      }
    }

    // Windows 以外向けの日本語フォント（Noto Sans JP）は日本語ページだけで読み込む
    if (locale.value === 'ja' && !route.meta.isRedirectEntry) {
      links.push(
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&display=swap',
        },
      )
    }

    return links
  }),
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
    // /ja#features のようにアンカー付きで別ページから来たときは、その見出しにフォーカスする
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
        <LocaleLink to="/" class="logo" @click="isMobileMenuOpen = false">
          <img :src="logoImage" alt="" class="logo-img" width="24" height="24" />
          <span class="logo-text">MediaDeck</span>
        </LocaleLink>

        <nav class="nav-links" :aria-label="t.mainNavLabel">
          <LocaleLink to="/#features" class="nav-link">{{ t.features }}</LocaleLink>
          <LocaleLink to="/#media" class="nav-link">{{ t.formats }}</LocaleLink>
          <LocaleLink
            to="/docs"
            :class="['nav-link', { 'is-active': logicalPath.startsWith('/docs') }]"
            :aria-current="logicalPath.startsWith('/docs') ? 'page' : undefined"
          >
            {{ t.docs }}
          </LocaleLink>
          <LocaleLink
            to="/feedback"
            :class="['nav-link', { 'is-active': logicalPath === '/feedback' }]"
          >
            {{ t.feedback }}
          </LocaleLink>
          <a :href="XMI_URL" target="_blank" rel="noopener noreferrer" class="nav-link"> xmi </a>
          <div class="nav-divider" aria-hidden="true"></div>
          <LanguageMenu variant="dropdown" />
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
          <LocaleLink to="/download" class="btn btn-primary btn-sm">{{ t.download }}</LocaleLink>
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
            <LocaleLink to="/#features" class="mobile-nav-link" @click="isMobileMenuOpen = false">
              {{ t.features }}
            </LocaleLink>
            <LocaleLink to="/#media" class="mobile-nav-link" @click="isMobileMenuOpen = false">
              {{ t.formats }}
            </LocaleLink>
            <LocaleLink
              to="/docs"
              :class="['mobile-nav-link', { 'is-active': logicalPath.startsWith('/docs') }]"
              :aria-current="logicalPath.startsWith('/docs') ? 'page' : undefined"
              @click="isMobileMenuOpen = false"
            >
              {{ t.docs }}
            </LocaleLink>
            <LocaleLink
              to="/feedback"
              :class="['mobile-nav-link', { 'is-active': logicalPath === '/feedback' }]"
              @click="isMobileMenuOpen = false"
            >
              {{ t.feedback }}
            </LocaleLink>
            <a
              :href="XMI_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="mobile-nav-link"
              @click="isMobileMenuOpen = false"
            >
              xmi
            </a>
            <LanguageMenu variant="mobile" @select="isMobileMenuOpen = false" />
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
              <LocaleLink
                to="/download"
                class="btn btn-primary btn-lg"
                @click="isMobileMenuOpen = false"
              >
                {{ t.download }}
              </LocaleLink>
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
            <LocaleLink to="/docs">{{ t.docsFooter }}</LocaleLink>
            <LocaleLink to="/feedback">{{ t.feedback }}</LocaleLink>
            <LocaleLink to="/faq">{{ t.faq }}</LocaleLink>
            <LocaleLink to="/changelog">{{ t.changelog }}</LocaleLink>
            <LocaleLink to="/privacy">{{ t.privacy }}</LocaleLink>
            <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer"> GitHub </a>
            <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer">
              {{ t.releases }}
            </a>
            <a :href="XMI_URL" target="_blank" rel="noopener noreferrer">
              {{ t.xmiFooter }}
            </a>
          </nav>
          <p class="copyright">
            <RichText :template="t.licenseTemplate">
              <template #license>
                <a :href="LICENSE_URL" target="_blank" rel="noopener noreferrer">GNU GPL v3.0</a>
              </template>
            </RichText>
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
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  backdrop-filter: blur(20px) saturate(160%);
  border-bottom: 1px solid var(--border-header-top);
  transition:
    background-color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-normal) var(--ease-out);
}

.site-header-scrolled {
  background-color: var(--bg-header-scrolled);
  border-bottom-color: var(--border-subtle);
  box-shadow: var(--shadow-header);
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

.nav-link:active {
  background-color: var(--fill-pressed);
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
  max-height: calc(100vh - var(--header-height));
  overflow-y: auto;
  background-color: var(--bg-acrylic-strong);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  backdrop-filter: blur(20px) saturate(160%);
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

@media (max-width: 860px) {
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

@media (min-width: 861px) {
  .mobile-menu-panel {
    display: none;
  }
}
</style>
