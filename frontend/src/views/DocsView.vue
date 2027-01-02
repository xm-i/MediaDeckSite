<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import LocaleLink from '@/components/LocaleLink.vue'
import { docLogicalPath, docPages, type DocGroup } from '@/docs/pages'
import { normalizeLogicalPath, useLocale } from '@/i18n'

interface NavItem {
  path: string
  title: string
  group: DocGroup
}

interface NavGroup {
  id: DocGroup
  title: string
  items: NavItem[]
}

const route = useRoute()
const { messages, toLocalePath } = useLocale()
const isDocsMenuOpen = ref(false)

const t = computed(() => messages.value.common.docsUi)

const navItems = computed<NavItem[]>(() =>
  docPages.map((page) => ({
    path: toLocalePath(docLogicalPath(page.slug)),
    title: messages.value.contentMeta.docs[page.slug].title,
    group: page.group,
  })),
)

// pages.ts の順のまま、同じグループが続く範囲を 1 つの見出しにまとめる
const navGroups = computed<NavGroup[]>(() => {
  const groups: NavGroup[] = []
  for (const item of navItems.value) {
    const last = groups[groups.length - 1]
    if (last && last.id === item.group) {
      last.items.push(item)
    } else {
      groups.push({
        id: item.group,
        title: t.value.docGroups[item.group],
        items: [item],
      })
    }
  }
  return groups
})

const currentPath = computed(() => normalizeLogicalPath(route.path))
const currentIndex = computed(() =>
  navItems.value.findIndex((item) => item.path === currentPath.value),
)

const currentTitle = computed(() => {
  const idx = currentIndex.value
  const item = idx >= 0 ? navItems.value[idx] : undefined
  return item ? item.title : t.value.docsFallback
})

const prevItem = computed<NavItem | undefined>(() => {
  const idx = currentIndex.value
  return idx > 0 ? navItems.value[idx - 1] : undefined
})

const nextItem = computed<NavItem | undefined>(() => {
  const idx = currentIndex.value
  return idx >= 0 && idx < navItems.value.length - 1 ? navItems.value[idx + 1] : undefined
})

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isDocsMenuOpen.value) {
    isDocsMenuOpen.value = false
  }
}

watch(
  () => route.path,
  () => {
    isDocsMenuOpen.value = false
  },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="docs-layout container">
    <!-- Mobile Sticky Docs Header -->
    <div class="docs-mobile-header">
      <button
        type="button"
        class="docs-mobile-menu-btn"
        :aria-expanded="isDocsMenuOpen"
        aria-controls="docs-sidebar-nav"
        @click="isDocsMenuOpen = !isDocsMenuOpen"
      >
        <span class="docs-mobile-label-group">
          <span class="docs-mobile-prefix">{{ t.mobilePrefix }}</span>
          <span class="active-title">{{ currentTitle }}</span>
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    </div>

    <!-- Sidebar Menu Drawer -->
    <aside id="docs-sidebar-nav" :class="['docs-sidebar', { 'mobile-open': isDocsMenuOpen }]">
      <div class="mobile-sidebar-header">
        <span class="mobile-sidebar-title">{{ t.sidebarTitle }}</span>
        <button
          type="button"
          class="close-btn"
          :aria-label="t.closeAriaLabel"
          @click="isDocsMenuOpen = false"
        >
          <svg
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

      <nav class="docs-nav" :aria-label="t.sidebarTitle">
        <section v-for="group in navGroups" :key="group.id" class="docs-nav-group">
          <h2 :id="`docs-nav-${group.id}`" class="docs-nav-heading">{{ group.title }}</h2>
          <ul :aria-labelledby="`docs-nav-${group.id}`">
            <li v-for="item in group.items" :key="item.path">
              <router-link
                :to="item.path"
                :class="{ active: currentPath === item.path }"
                @click="isDocsMenuOpen = false"
              >
                {{ item.title }}
              </router-link>
            </li>
          </ul>
        </section>
      </nav>
    </aside>

    <!-- Overlay backdrop for mobile drawer -->
    <transition name="fade">
      <div
        v-if="isDocsMenuOpen"
        class="docs-mobile-overlay"
        aria-hidden="true"
        @click="isDocsMenuOpen = false"
      ></div>
    </transition>

    <!-- Main Content Area -->
    <main id="main" class="docs-main">
      <div class="docs-article-column">
        <nav class="docs-breadcrumb" :aria-label="t.breadcrumbAriaLabel">
          <LocaleLink to="/docs" class="breadcrumb-root">{{ t.breadcrumbRoot }}</LocaleLink>
          <span class="breadcrumb-sep" aria-hidden="true">/</span>
          <span class="breadcrumb-current">{{ currentTitle }}</span>
        </nav>

        <article class="docs-content">
          <router-view />
        </article>

        <nav v-if="prevItem || nextItem" class="docs-pager" :aria-label="t.pagerAriaLabel">
          <router-link v-if="prevItem" :to="prevItem.path" class="pager-card pager-prev">
            <span class="pager-dir">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              {{ t.prevLabel }}
            </span>
            <span class="pager-title">{{ prevItem.title }}</span>
          </router-link>
          <div v-else class="pager-spacer" aria-hidden="true"></div>

          <router-link v-if="nextItem" :to="nextItem.path" class="pager-card pager-next">
            <span class="pager-dir">
              {{ t.nextLabel }}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
            <span class="pager-title">{{ nextItem.title }}</span>
          </router-link>
        </nav>
      </div>
    </main>
  </div>
</template>

<style scoped>
.docs-layout {
  display: flex;
  gap: 48px;
  padding-top: 96px;
  padding-bottom: 64px;
  align-items: flex-start;
  width: 100%;
}

.docs-sidebar {
  width: 240px;
  flex-shrink: 0;
  position: sticky;
  top: 84px;
  max-height: calc(100vh - 100px);
  overflow-y: auto;
}

/* グループの間に罫線を引き、見出しから次のグループが始まることを示す */
.docs-nav-group + .docs-nav-group {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
}

/*
 * グループ見出し（押せない）: 小さめ・色を落とした文字で、リンクより左に置く。
 * リンクは見出しの下に字下げし、縦の罫線でぶら下げる（Fluent の NavigationView の見出しと項目に合わせる）。
 */
.docs-nav-heading {
  font-size: var(--text-caption);
  font-weight: 600;
  line-height: 1.4;
  color: var(--text-muted);
  padding: 0 12px 8px;
  margin: 0;
  cursor: default;
}

.mobile-sidebar-header,
.docs-mobile-header {
  display: none;
}

.docs-nav ul {
  list-style: none;
  padding: 0;
  margin: 0 0 0 12px;
  border-left: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* 開けるページ: 見出しより大きく濃い文字、行全体が押せる範囲。ホバーで背景と左の線が出る */
.docs-nav a {
  display: flex;
  align-items: center;
  margin-left: -1px;
  padding: 8px 12px;
  color: var(--text-primary);
  text-decoration: none;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  border-left: 2px solid transparent;
  font-size: var(--text-small);
  font-weight: 400;
  line-height: 1.4;
  transition:
    color 140ms var(--ease-out),
    background-color 140ms var(--ease-out),
    border-color 140ms var(--ease-out);
}

.docs-nav a:hover {
  background-color: var(--fill-hover);
  border-left-color: var(--border-strong);
}

.docs-nav a:active {
  background-color: var(--fill-pressed);
}

/* サイドバーは overflow で切れるため、フォーカス枠は内側に描く */
.docs-nav a:focus-visible {
  outline-offset: -2px;
}

.docs-nav a.active {
  background-color: var(--accent-subtle);
  border-left-color: var(--accent-text);
  color: var(--accent-text);
  font-weight: 600;
}

.docs-main {
  flex: 1 1 auto;
  min-width: 0;
}

.docs-article-column {
  max-width: 760px;
}

.docs-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8125rem;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.breadcrumb-root {
  color: var(--text-secondary);
}

.breadcrumb-root:hover {
  color: var(--accent-text);
}

.breadcrumb-current {
  color: var(--text-secondary);
}

/* Previous / Next Chapter Navigation */
.docs-pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--border-subtle);
}

.pager-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition:
    border-color 140ms var(--ease-out),
    background-color 140ms var(--ease-out),
    transform 80ms var(--ease-out);
}

.pager-card:hover {
  border-color: var(--border-hover);
  background-color: var(--bg-surface-elevated);
}

.pager-card:active {
  transform: scale(0.985);
}

.pager-next {
  align-items: flex-end;
  text-align: right;
}

.pager-dir {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.pager-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text-primary);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 180ms var(--ease-out);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 860px) {
  .docs-layout {
    flex-direction: column;
    padding-top: 76px;
    gap: 16px;
  }

  .docs-mobile-header {
    display: block;
    position: sticky;
    top: 68px;
    z-index: 99;
    width: 100%;
  }

  .docs-mobile-menu-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 44px;
    padding: 10px 14px;
    background-color: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: var(--shadow-flyout);
    transition:
      border-color 140ms var(--ease-out),
      background-color 140ms var(--ease-out),
      transform 80ms var(--ease-out);
  }

  .docs-mobile-menu-btn:hover {
    border-color: var(--border-hover);
    background-color: var(--bg-surface-elevated);
  }

  .docs-mobile-menu-btn:active {
    transform: scale(0.99);
  }

  .docs-mobile-label-group {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .docs-mobile-prefix {
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--text-muted);
    background-color: var(--bg-surface-elevated);
    border: 1px solid var(--border-subtle);
    padding: 2px 6px;
    border-radius: var(--radius-xs);
    flex-shrink: 0;
  }

  .active-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .docs-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 280px;
    max-width: 85vw;
    height: 100vh;
    background-color: var(--bg-surface);
    border-right: 1px solid var(--border-subtle);
    z-index: 2000;
    padding: 16px;
    transform: translateX(-100%);
    transition: transform 200ms var(--ease-out);
    display: flex;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    box-shadow: var(--shadow-flyout);
  }

  .docs-sidebar.mobile-open {
    transform: translateX(0);
  }

  .mobile-sidebar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .mobile-sidebar-title {
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .close-btn {
    min-width: 44px;
    min-height: 44px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition:
      color 140ms var(--ease-out),
      background-color 140ms var(--ease-out);
  }

  .close-btn:hover {
    color: var(--text-primary);
    background-color: var(--fill-hover);
  }

  .docs-nav a {
    min-height: 44px;
  }

  .docs-mobile-overlay {
    position: fixed;
    inset: 0;
    background-color: var(--overlay);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
    z-index: 1999;
  }
}

@media (max-width: 640px) {
  .docs-pager {
    grid-template-columns: 1fr;
  }

  .pager-spacer {
    display: none;
  }
}
</style>

<style>
/* Global styles for documentation page templates */
.docs-content h1 {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 700;
  margin-bottom: 20px;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.docs-content h2 {
  font-size: 1.375rem;
  font-weight: 600;
  margin-top: 40px;
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-primary);
}

.docs-content h3 {
  font-size: 1.0625rem;
  font-weight: 600;
  margin-top: 28px;
  margin-bottom: 10px;
  color: var(--text-primary);
}

.docs-content h2[id],
.docs-content h3[id] {
  scroll-margin-top: calc(var(--header-height) + var(--space-6));
}

@media (max-width: 860px) {
  .docs-content h2[id],
  .docs-content h3[id] {
    scroll-margin-top: calc(var(--header-height) + 64px);
  }
}

.docs-content p {
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 16px;
  font-size: 0.9375rem;
}

.docs-content ul {
  margin-bottom: 20px;
  padding-left: 20px;
  color: var(--text-secondary);
  font-size: 0.9375rem;
}

.docs-content ol {
  margin-bottom: 20px;
  padding-left: 24px;
  color: var(--text-secondary);
  font-size: 0.9375rem;
}

.docs-content li > ul,
.docs-content li > ol {
  margin-top: 8px;
  margin-bottom: 0;
}

.docs-content a {
  color: var(--accent-text);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.docs-content kbd {
  display: inline-block;
  min-width: 1.6em;
  padding: 0 6px;
  border: 1px solid var(--border-hover);
  border-bottom-width: 2px;
  border-radius: var(--radius-sm);
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-size: 0.8125em;
  line-height: 1.6;
  text-align: center;
  white-space: nowrap;
}

/* 補足・注意（Fluent の InfoBar に寄せた罫線のみの囲み） */
.docs-content .note {
  margin: 0 0 20px;
  padding: 12px 16px;
  border: 1px solid var(--border-subtle);
  border-left: 3px solid var(--accent-primary);
  border-radius: var(--radius-sm);
  background-color: var(--bg-surface);
}

.docs-content .note p:last-child,
.docs-content .note ul:last-child {
  margin-bottom: 0;
}

.docs-content li {
  margin-bottom: 8px;
  line-height: 1.65;
}

.docs-content li strong {
  color: var(--text-primary);
  font-weight: 600;
}

.docs-content code {
  font-family: var(--font-mono);
  background-color: var(--fill-hover);
  color: var(--text-primary);
  padding: 1px 4px;
  border-radius: var(--radius-sm);
  font-size: 0.875em;
}

/* 表の中の長いコード（テーブル名・JSON の例など）で、スマートフォンの画面幅を超えないよう折り返す */
.docs-content td code {
  overflow-wrap: anywhere;
}

.docs-content table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  overflow: hidden;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

.docs-content th,
.docs-content td {
  padding: 12px 16px;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--border-subtle);
}

.docs-content tr:last-child th,
.docs-content tr:last-child td {
  border-bottom: none;
}

.docs-content th + th,
.docs-content th + td,
.docs-content td + td {
  border-left: 1px solid var(--border-subtle);
}

.docs-content th {
  background-color: var(--bg-surface-elevated);
  font-weight: 600;
  color: var(--text-primary);
}

.docs-content td {
  color: var(--text-secondary);
}

.docs-content td:first-child {
  min-width: 7em;
}

.docs-content td:has(> kbd) {
  white-space: nowrap;
}

.docs-content td strong {
  color: var(--text-primary);
  font-weight: 600;
}

@media (max-width: 640px) {
  .docs-content table {
    display: block;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
}
</style>
