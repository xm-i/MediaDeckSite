<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch, type ComponentPublicInstance } from 'vue'
import { useRoute } from 'vue-router'
import AppScreenshot from '@/components/AppScreenshot.vue'
import LocaleLink from '@/components/LocaleLink.vue'
import RichText from '@/components/RichText.vue'
import {
  appearanceShotMeta,
  coreShowcaseIds,
  heroShotMeta,
  moreFeatureLinks,
  secondaryShowcaseIds,
  showcaseMetas,
  type CoreShowcaseId,
  type HomeShowcaseMeta,
} from '@/data/homeStructure'
import { useLocale } from '@/i18n'
import { heroWallpaperUrl } from '@/images/heroWallpaper'
import { SAMPLE_CREDITS_URL, WIKIMEDIA_COMMONS_URL } from '@/links'
import { findScreenshot } from '@/screenshots'

const route = useRoute()
const { locale, messages } = useLocale()
const t = computed(() => messages.value.home)

interface ShowcaseViewModel<
  TId extends HomeShowcaseMeta['id'] = HomeShowcaseMeta['id'],
> extends HomeShowcaseMeta {
  id: TId
  title: string
  lead: string
  points: string[]
  docsLabel: string
  shots: (HomeShowcaseMeta['shots'][number] & { alt: string })[]
}

const showcaseMap = computed(() => {
  const map = new Map<HomeShowcaseMeta['id'], ShowcaseViewModel>()
  for (const meta of showcaseMetas) {
    const copy = t.value.showcases[meta.id]
    map.set(meta.id, {
      ...meta,
      title: copy.title,
      lead: copy.lead,
      points: copy.points,
      docsLabel: copy.docsLabel,
      shots: meta.shots.map((shot, idx) => ({
        ...shot,
        alt: copy.shotAlts[idx] ?? '',
      })),
    })
  }
  return map
})

const coreShowcases = computed<ShowcaseViewModel<CoreShowcaseId>[]>(() =>
  coreShowcaseIds.flatMap((id) => {
    const item = showcaseMap.value.get(id)
    return item ? [{ ...item, id }] : []
  }),
)

const secondaryShowcases = computed(() =>
  secondaryShowcaseIds
    .map((id) => showcaseMap.value.get(id))
    .filter((item): item is ShowcaseViewModel => item !== undefined),
)

const moreFeatures = computed(() =>
  t.value.more.map((item, idx) => ({
    ...item,
    to: moreFeatureLinks[idx] ?? '/docs',
  })),
)

/** ヒーロープレビューのライト／ダーク切り替え（SSG 時は auto で OS テーマに追従） */
const heroTheme = ref<'auto' | 'light' | 'dark'>('auto')
const osDark = ref(false)
const hasHeroDarkShot = computed(() =>
  Boolean(findScreenshot(heroShotMeta.name, locale.value)?.dark),
)

const isHeroLightSelected = computed(() =>
  heroTheme.value === 'auto' ? !osDark.value : heroTheme.value === 'light',
)
const isHeroDarkSelected = computed(() =>
  heroTheme.value === 'auto' ? osDark.value : heroTheme.value === 'dark',
)

const setHeroTheme = (next: 'light' | 'dark') => {
  heroTheme.value = next
}

/** 中核 4 機能のピボットタブ */
const activeTab = ref<CoreShowcaseId>('search')
const tabRefs = ref<(HTMLButtonElement | null)[]>([])

const setTabRef = (el: Element | ComponentPublicInstance | null, idx: number) => {
  tabRefs.value[idx] = el instanceof HTMLButtonElement ? el : null
}

const isCoreShowcaseId = (value: string): value is CoreShowcaseId =>
  (coreShowcaseIds as readonly string[]).includes(value)

const selectTab = (id: CoreShowcaseId) => {
  activeTab.value = id
}

const onTabKeydown = (event: KeyboardEvent, currentIndex: number) => {
  const total = coreShowcaseIds.length
  let nextIndex: number | undefined
  if (event.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % total
  } else if (event.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + total) % total
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = total - 1
  } else {
    return
  }
  event.preventDefault()
  const nextId = coreShowcaseIds[nextIndex]
  if (!nextId) return
  activeTab.value = nextId
  tabRefs.value[nextIndex]?.focus()
}

const syncTabFromHash = () => {
  const raw = route.hash.startsWith('#') ? route.hash.slice(1) : ''
  if (isCoreShowcaseId(raw)) {
    activeTab.value = raw
  }
}

const splitQueryTokens = (example: string): string[] => example.split(/\s{2,}/).filter(Boolean)

let colorSchemeQuery: MediaQueryList | null = null
const handleColorSchemeChange = (event: MediaQueryListEvent) => {
  osDark.value = event.matches
}

onMounted(() => {
  syncTabFromHash()
  colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)')
  osDark.value = colorSchemeQuery.matches
  colorSchemeQuery.addEventListener('change', handleColorSchemeChange)
})

onUnmounted(() => {
  colorSchemeQuery?.removeEventListener('change', handleColorSchemeChange)
  colorSchemeQuery = null
})

watch(() => route.hash, syncTabFromHash)
</script>

<template>
  <main id="main" class="home">
    <section class="hero-band" aria-labelledby="hero-title">
      <div class="hero-backdrop" aria-hidden="true">
        <img
          :src="heroWallpaperUrl"
          alt=""
          class="hero-backdrop-img"
          decoding="async"
          fetchpriority="high"
        />
        <div class="hero-backdrop-scrim"></div>
      </div>

      <div class="container hero-inner">
        <div class="hero-copy">
          <h1 id="hero-title" class="hero-title">{{ t.heroTitle }}</h1>
          <p class="hero-lead">{{ t.heroLead }}</p>
          <div class="hero-actions hero-actions-center">
            <LocaleLink to="/download" class="btn btn-primary btn-lg">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              {{ t.download }}
            </LocaleLink>
            <LocaleLink to="/docs" class="btn btn-secondary btn-lg hero-secondary-btn">
              {{ t.readDocs }}
            </LocaleLink>
          </div>
          <p class="hero-meta">{{ t.heroMeta }}</p>
        </div>

        <div class="hero-stage">
          <div class="acrylic-stage">
            <div v-if="hasHeroDarkShot" class="hero-stage-bar">
              <div
                :class="['theme-toggle-group', { 'is-auto': heroTheme === 'auto' }]"
                role="group"
                :aria-label="t.heroPreviewThemeLabel"
              >
                <button
                  type="button"
                  data-theme="light"
                  :class="['theme-toggle-btn', { 'is-active': heroTheme === 'light' }]"
                  :aria-pressed="isHeroLightSelected"
                  @click="setHeroTheme('light')"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                  </svg>
                  <span>{{ t.heroThemeLight }}</span>
                </button>
                <button
                  type="button"
                  data-theme="dark"
                  :class="['theme-toggle-btn', { 'is-active': heroTheme === 'dark' }]"
                  :aria-pressed="isHeroDarkSelected"
                  @click="setHeroTheme('dark')"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                  <span>{{ t.heroThemeDark }}</span>
                </button>
              </div>
            </div>

            <AppScreenshot
              :name="heroShotMeta.name"
              :alt="t.heroShotAlt"
              :todo="heroShotMeta.todo"
              :theme="heroTheme"
              class="window-shot hero-window-shot"
              sizes="(max-width: 1120px) 100vw, 1080px"
              eager
              zoomable
            />
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="section container" aria-labelledby="features-title">
      <header class="section-head">
        <h2 id="features-title" class="section-title">{{ t.featuresTitle }}</h2>
        <p class="section-lead">{{ t.featuresLead }}</p>
      </header>

      <div class="pivot-shell mica-panel">
        <div class="pivot-tablist" role="tablist" :aria-label="t.featuresTitle">
          <button
            v-for="(item, idx) in coreShowcases"
            :id="`tab-${item.id}`"
            :key="item.id"
            :ref="(el) => setTabRef(el, idx)"
            type="button"
            role="tab"
            :class="['pivot-tab', { 'is-selected': activeTab === item.id }]"
            :aria-selected="activeTab === item.id"
            :aria-controls="`panel-${item.id}`"
            :tabindex="activeTab === item.id ? 0 : -1"
            @click="selectTab(item.id)"
            @keydown="onTabKeydown($event, idx)"
          >
            {{ t.featureTabs[item.id] }}
          </button>
        </div>

        <div class="pivot-panels">
          <article
            v-for="item in coreShowcases"
            v-show="activeTab === item.id"
            :id="`panel-${item.id}`"
            :key="item.id"
            :hidden="activeTab !== item.id"
            role="tabpanel"
            :aria-labelledby="`tab-${item.id}`"
            class="pivot-panel"
          >
            <div class="showcase-copy">
              <h3 :id="`${item.id}-title`" class="showcase-title">{{ item.title }}</h3>
              <p class="showcase-lead">{{ item.lead }}</p>
              <div v-if="item.example" class="search-query-bar">
                <svg
                  class="search-query-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <div class="search-query-tokens">
                  <code
                    v-for="token in splitQueryTokens(item.example)"
                    :key="token"
                    class="query-token"
                  >
                    {{ token }}
                  </code>
                </div>
              </div>
              <ul class="plain-list">
                <li v-for="point in item.points" :key="point">{{ point }}</li>
              </ul>
              <p class="showcase-docs">
                <LocaleLink :to="item.docsTo" class="text-link">
                  <span>{{ item.docsLabel }}</span>
                  <span class="link-arrow" aria-hidden="true">→</span>
                </LocaleLink>
              </p>
            </div>

            <div class="media-stage">
              <div class="showcase-shots" :style="{ maxWidth: item.shots[0]?.maxWidth }">
                <AppScreenshot
                  v-for="shot in item.shots"
                  :key="shot.name"
                  :name="shot.name"
                  :alt="shot.alt"
                  :todo="shot.todo"
                  :aspect="shot.aspect"
                  class="window-shot"
                  :sizes="`(max-width: 960px) 100vw, ${shot.maxWidth ?? '640px'}`"
                  zoomable
                />
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="secondary-grid">
        <article
          v-for="item in secondaryShowcases"
          :id="item.id"
          :key="item.id"
          :class="['secondary-panel', 'mica-panel', `secondary-${item.id}`]"
          :aria-labelledby="`${item.id}-title`"
        >
          <div class="showcase-copy">
            <h3 :id="`${item.id}-title`" class="showcase-title">{{ item.title }}</h3>
            <p class="showcase-lead">{{ item.lead }}</p>
            <ul class="plain-list">
              <li v-for="point in item.points" :key="point">{{ point }}</li>
            </ul>
            <p class="showcase-docs">
              <LocaleLink :to="item.docsTo" class="text-link">
                <span>{{ item.docsLabel }}</span>
                <span class="link-arrow" aria-hidden="true">→</span>
              </LocaleLink>
            </p>
          </div>

          <div
            :class="[
              'media-stage',
              item.id === 'web-viewer' ? 'media-stage-phone' : 'media-stage-stack',
            ]"
          >
            <div
              :class="['showcase-shots', { 'phone-shots': item.id === 'web-viewer' }]"
              :style="{ maxWidth: item.shots[0]?.maxWidth }"
            >
              <AppScreenshot
                v-for="shot in item.shots"
                :key="shot.name"
                :name="shot.name"
                :alt="shot.alt"
                :todo="shot.todo"
                :aspect="shot.aspect"
                :class="item.id === 'web-viewer' ? 'phone-shot' : 'window-shot'"
                :sizes="`(max-width: 960px) 100vw, ${shot.maxWidth ?? '600px'}`"
                zoomable
              />
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="more" class="section container" aria-labelledby="more-title">
      <header class="section-head">
        <h2 id="more-title" class="section-title">{{ t.moreTitle }}</h2>
        <p class="section-lead">{{ t.moreLead }}</p>
      </header>
      <dl class="feature-list">
        <div v-for="item in moreFeatures" :key="item.title" class="feature">
          <dt class="feature-title">
            <LocaleLink :to="item.to" class="feature-link">
              <span>{{ item.title }}</span>
              <span class="feature-arrow" aria-hidden="true">→</span>
            </LocaleLink>
          </dt>
          <dd class="feature-body">
            <p>{{ item.body }}</p>
          </dd>
        </div>
      </dl>
    </section>

    <section id="appearance" class="section container" aria-labelledby="appearance-title">
      <header class="section-head">
        <h2 id="appearance-title" class="section-title">{{ t.appearanceTitle }}</h2>
        <p class="section-lead">{{ t.appearanceLead }}</p>
      </header>
      <div class="appearance-stage">
        <AppScreenshot
          :name="appearanceShotMeta.name"
          :alt="t.appearanceShotAlt"
          :todo="appearanceShotMeta.todo"
          :aspect="appearanceShotMeta.aspect"
          class="appearance-shot"
          sizes="(max-width: 1200px) 100vw, 1120px"
          zoomable
        />
      </div>
    </section>

    <section id="media" class="section container" aria-labelledby="media-title">
      <header class="section-head">
        <h2 id="media-title" class="section-title">{{ t.mediaTitle }}</h2>
        <p class="section-lead">{{ t.mediaLead }}</p>
      </header>
      <div class="mica-panel media-panel">
        <table class="media-table">
          <thead>
            <tr>
              <th scope="col">{{ t.mediaHead.kind }}</th>
              <th scope="col">{{ t.mediaHead.formats }}</th>
              <th scope="col">{{ t.mediaHead.note }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in t.media" :key="row.kind">
              <th scope="row">{{ row.kind }}</th>
              <td>{{ row.formats }}</td>
              <td class="media-note">{{ row.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="media-footnote">{{ t.mediaNote }}</p>
    </section>

    <section id="requirements" class="section container" aria-labelledby="specs-title">
      <div class="mica-panel specs">
        <div class="specs-copy">
          <h2 id="specs-title" class="section-title">{{ t.specsTitle }}</h2>
          <p class="section-lead">{{ t.specsLead }}</p>
          <div class="hero-actions">
            <LocaleLink to="/download" class="btn btn-primary btn-md">
              {{ t.download }}
            </LocaleLink>
            <LocaleLink to="/docs" class="btn btn-secondary btn-md">{{ t.readDocs }}</LocaleLink>
          </div>
        </div>
        <dl class="spec-list">
          <div v-for="spec in t.specs" :key="spec.label" class="spec">
            <dt>{{ spec.label }}</dt>
            <dd>{{ spec.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <p class="credit container">
      <RichText :template="t.creditTemplate">
        <template #commons>
          <a :href="WIKIMEDIA_COMMONS_URL" target="_blank" rel="noopener noreferrer"
            >Wikimedia Commons</a
          >
        </template>
        <template #credits>
          <a :href="SAMPLE_CREDITS_URL" target="_blank" rel="noopener noreferrer">{{
            t.creditLink
          }}</a>
        </template>
      </RichText>
    </p>
  </main>
</template>

<style scoped>
.home {
  position: relative;
}

/* Hero: デスクトップ壁紙の上に半透明ウィンドウが浮かぶ縦構成 */
.hero-band {
  position: relative;
  padding-top: calc(var(--header-height) + var(--space-12));
  padding-bottom: var(--space-16);
  overflow: clip;
}

.hero-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.hero-backdrop-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}

@media (prefers-color-scheme: dark) {
  .hero-backdrop-img {
    filter: brightness(0.46) contrast(1.08) saturate(0.85);
  }
}

.hero-backdrop-scrim {
  position: absolute;
  inset: 0;
  background: var(--hero-scrim);
}

.hero-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-10);
}

.hero-copy {
  max-width: 780px;
  text-align: center;
}

.hero-title {
  font-size: var(--text-display);
  font-weight: 600;
  line-height: 1.22;
  letter-spacing: -0.025em;
  margin-bottom: var(--space-5);
  text-wrap: balance;
}

.hero-title:lang(ja) {
  word-break: auto-phrase;
}

.hero-lead {
  font-size: var(--text-body-large);
  color: var(--text-secondary);
  max-width: 42em;
  margin: 0 auto var(--space-8);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero-actions-center {
  justify-content: center;
}

.hero-secondary-btn {
  background-color: var(--bg-acrylic-strong);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  backdrop-filter: blur(12px) saturate(140%);
  border-color: var(--border-window);
}

.hero-secondary-btn:hover {
  background-color: var(--bg-surface);
  border-color: var(--border-hover);
}

.hero-meta {
  margin-top: var(--space-5);
  font-size: var(--text-small);
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}

/* 大判ヒーローウィンドウの Acrylic フレーム */
.hero-stage {
  width: 100%;
  max-width: 1080px;
}

.acrylic-stage {
  background-color: var(--bg-acrylic);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  backdrop-filter: blur(24px) saturate(150%);
  border: 1px solid var(--border-window);
  border-top-color: var(--border-acrylic);
  border-radius: var(--radius-stage);
  padding: var(--space-2);
  box-shadow: var(--shadow-window);
}

.hero-stage-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: var(--space-1) var(--space-1) var(--space-2);
}

.theme-toggle-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--radius-md);
  background-color: var(--bg-stage-well);
  border: 1px solid var(--border-subtle);
}

.theme-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 4px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: var(--text-caption);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    transform var(--duration-press) var(--ease-out);
}

.theme-toggle-btn:hover {
  color: var(--text-primary);
}

.theme-toggle-btn:active {
  transform: scale(0.97);
}

.theme-toggle-btn.is-active,
.theme-toggle-group.is-auto .theme-toggle-btn[data-theme='light'] {
  color: var(--text-primary);
  background-color: var(--bg-surface);
  border-color: var(--border-subtle);
  box-shadow: var(--shadow-card);
}

@media (prefers-color-scheme: dark) {
  .theme-toggle-group.is-auto .theme-toggle-btn[data-theme='light'] {
    color: var(--text-secondary);
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  .theme-toggle-group.is-auto .theme-toggle-btn[data-theme='dark'] {
    color: var(--text-primary);
    background-color: var(--bg-surface);
    border-color: var(--border-subtle);
    box-shadow: var(--shadow-card);
  }
}

.window-shot {
  overflow: hidden;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-window);
  box-shadow: var(--shadow-card);
}

.hero-window-shot {
  box-shadow: none;
}

.phone-shot {
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid var(--border-window);
  box-shadow: var(--shadow-window);
}

/* Shared section & Mica panel primitives */
.section {
  padding-top: var(--space-16);
  padding-bottom: var(--space-16);
}

.section-head {
  margin-bottom: var(--space-8);
}

.section-title {
  font-size: var(--text-title);
  letter-spacing: -0.015em;
  margin-bottom: var(--space-2);
}

.section-lead {
  color: var(--text-secondary);
  max-width: 44em;
}

.mica-panel {
  background-color: var(--bg-mica-panel);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-stage);
  box-shadow: var(--shadow-card);
}

/* Pivot showcase (core 4 features) */
.pivot-shell {
  overflow: hidden;
}

.pivot-tablist {
  display: flex;
  flex-wrap: nowrap;
  gap: var(--space-1);
  overflow-x: auto;
  padding: var(--space-2) var(--space-6) 0;
  border-bottom: 1px solid var(--border-subtle);
  scrollbar-width: none;
}

.pivot-tablist::-webkit-scrollbar {
  display: none;
}

.pivot-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: var(--space-2) var(--space-4);
  border: 0;
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-display);
  font-size: var(--text-small);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-press) var(--ease-out);
}

.pivot-tab:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.pivot-tab:active {
  transform: scale(0.98);
}

.pivot-tab:focus-visible {
  outline-offset: -2px;
}

.pivot-tab::after {
  content: '';
  position: absolute;
  left: var(--space-3);
  right: var(--space-3);
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background-color: var(--accent-primary);
  transform: scaleX(0);
  transition: transform var(--duration-normal) var(--ease-out);
}

.pivot-tab.is-selected {
  color: var(--text-primary);
}

.pivot-tab.is-selected::after {
  transform: scaleX(1);
}

.pivot-panel {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-10);
  align-items: center;
  padding: var(--space-8);
}

.pivot-panel[hidden] {
  display: none;
}

.showcase-title {
  font-size: var(--text-subtitle);
  letter-spacing: -0.01em;
  margin-bottom: var(--space-2);
}

.showcase-lead {
  color: var(--text-secondary);
}

/* Search query inline bar */
.search-query-bar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-5);
  padding: var(--space-2) var(--space-3);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-bottom-color: var(--border-hover);
  border-radius: var(--radius-sm);
  overflow-x: auto;
}

.search-query-icon {
  color: var(--text-muted);
  flex-shrink: 0;
}

.search-query-tokens {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.query-token {
  display: inline-flex;
  align-items: center;
  padding: 2px var(--space-2);
  border-radius: var(--radius-sm);
  background-color: var(--fill-hover);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font-size: var(--text-caption);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.plain-list {
  margin-top: var(--space-5);
  padding-left: 1.25em;
  color: var(--text-secondary);
  font-size: var(--text-small);
}

.plain-list li + li {
  margin-top: var(--space-2);
}

.showcase-docs {
  margin-top: var(--space-5);
  font-size: var(--text-small);
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--accent-text);
  font-weight: 600;
}

.text-link:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.link-arrow,
.feature-arrow {
  display: inline-block;
  transition: transform var(--duration-normal) var(--ease-out);
}

.text-link:hover .link-arrow,
.text-link:focus-visible .link-arrow,
.feature-link:hover .feature-arrow,
.feature-link:focus-visible .feature-arrow {
  transform: translateX(3px);
}

.media-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 380px;
  padding: var(--space-5);
  background-color: var(--bg-stage-well);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.media-stage-phone {
  min-height: 0;
  padding: var(--space-6);
}

.media-stage-stack {
  min-height: 0;
  padding: var(--space-5);
}

.showcase-shots {
  display: grid;
  gap: var(--space-4);
  width: 100%;
  justify-items: center;
}

.showcase-shots > * {
  width: 100%;
}

/* Secondary asymmetric 2-column panels (web-viewer + tidy) */
.secondary-grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-6);
  margin-top: var(--space-6);
  align-items: stretch;
}

.secondary-panel {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-6);
  padding: var(--space-8);
}

/* More features: 罫線リスト + ホバー矢印 */
.feature-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--space-10);
}

.feature {
  padding: var(--space-6) 0;
  border-top: 1px solid var(--border-subtle);
  transition: border-color var(--duration-normal) var(--ease-out);
}

.feature:has(.feature-link:hover),
.feature:has(.feature-link:focus-visible) {
  border-top-color: var(--accent-border);
}

.feature-title {
  font-family: var(--font-display);
  font-size: var(--text-body-large);
  font-weight: 600;
  margin-bottom: var(--space-2);
}

.feature-link {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: var(--text-primary);
}

.feature-arrow {
  font-size: 0.9em;
  color: var(--text-muted);
  transition:
    transform var(--duration-normal) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.feature-link:hover,
.feature-link:focus-visible {
  color: var(--accent-text);
}

.feature-link:hover .feature-arrow,
.feature-link:focus-visible .feature-arrow {
  color: var(--accent-text);
}

.feature-body {
  color: var(--text-secondary);
  font-size: var(--text-small);
}

.feature-body p {
  max-width: 36em;
}

/* Appearance stage (透過 home-appearance.png をデスクトップ背景上に浮かせる) */
.appearance-stage {
  background: var(--appearance-stage-bg);
  border: 1px solid var(--border-window);
  border-radius: var(--radius-stage);
  padding: var(--space-8);
  box-shadow: var(--shadow-window);
}

.appearance-shot {
  border-radius: var(--radius-md);
}

/* Media table panel */
.media-panel {
  padding: var(--space-2) var(--space-8);
}

.media-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-small);
  font-variant-numeric: tabular-nums;
}

.media-table th,
.media-table td {
  text-align: left;
  vertical-align: top;
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  border-top: 1px solid var(--border-subtle);
}

.media-table tbody tr {
  transition: background-color var(--duration-fast) var(--ease-out);
}

.media-table tbody tr:hover {
  background-color: var(--fill-hover);
}

.media-table thead th {
  font-size: var(--text-caption);
  font-weight: 600;
  color: var(--text-muted);
  border-top: none;
  padding-top: var(--space-4);
}

.media-table tbody th {
  font-weight: 600;
  white-space: nowrap;
  width: 9em;
  padding-left: var(--space-2);
}

.media-table td {
  color: var(--text-primary);
}

.media-note {
  color: var(--text-secondary) !important;
  width: 36%;
  padding-right: var(--space-2);
}

.media-footnote {
  margin-top: var(--space-4);
  font-size: var(--text-small);
  color: var(--text-muted);
}

/* Requirements */
.specs {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-10);
  align-items: start;
  padding: var(--space-10);
}

.specs .section-lead {
  margin-bottom: var(--space-6);
}

.spec-list {
  display: grid;
}

.spec {
  display: grid;
  grid-template-columns: 7.5em minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--border-subtle);
}

.spec:first-child {
  border-top: none;
  padding-top: 0;
}

.spec dt {
  font-weight: 600;
  color: var(--text-primary);
}

.spec dd {
  color: var(--text-secondary);
}

.credit {
  padding-top: var(--space-4);
  padding-bottom: var(--space-12);
  font-size: var(--text-caption);
  color: var(--text-muted);
}

.credit a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.credit a:hover {
  color: var(--text-primary);
}

@media (prefers-reduced-motion: reduce) {
  .link-arrow,
  .feature-arrow {
    transform: none !important;
  }

  .theme-toggle-btn:active,
  .pivot-tab:active {
    transform: none !important;
  }
}

@media (max-width: 960px) {
  .hero-band {
    padding-top: calc(var(--header-height) + var(--space-10));
    padding-bottom: var(--space-12);
  }

  .pivot-panel,
  .secondary-grid,
  .specs {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-8);
  }

  .media-stage {
    min-height: 0;
  }

  .feature-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--space-8);
  }
}

@media (max-width: 640px) {
  .section {
    padding-top: var(--space-12);
    padding-bottom: var(--space-12);
  }

  .hero-inner {
    gap: var(--space-8);
  }

  .pivot-tablist {
    padding: var(--space-2) var(--space-3) 0;
  }

  .pivot-panel,
  .secondary-panel,
  .specs {
    padding: var(--space-5);
  }

  .appearance-stage {
    padding: var(--space-4);
  }

  .media-panel {
    padding: var(--space-2) var(--space-5);
  }

  .feature-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .media-table thead {
    display: none;
  }

  .media-table tr {
    display: grid;
    padding: var(--space-4) 0;
    border-top: 1px solid var(--border-subtle);
  }

  .media-table tbody tr:first-child {
    border-top: none;
  }

  .media-table th,
  .media-table td {
    border: none;
    padding: 0;
    width: auto !important;
  }

  .media-table tbody th {
    margin-bottom: var(--space-1);
  }

  .spec {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-1);
  }

  .theme-toggle-btn {
    min-height: 44px;
  }
}
</style>
