<script setup lang="ts">
import { computed } from 'vue'
import AppScreenshot from '@/components/AppScreenshot.vue'
import LocaleLink from '@/components/LocaleLink.vue'
import RichText from '@/components/RichText.vue'
import {
  appearanceShotMeta,
  heroShotMeta,
  moreFeatureLinks,
  showcaseMetas,
} from '@/data/homeStructure'
import { useLocale } from '@/i18n'
import { SAMPLE_CREDITS_URL, WIKIMEDIA_COMMONS_URL } from '@/links'

const { messages } = useLocale()
const t = computed(() => messages.value.home)

const showcases = computed(() =>
  showcaseMetas.map((meta) => {
    const copy = t.value.showcases[meta.id]
    return {
      ...meta,
      title: copy.title,
      lead: copy.lead,
      points: copy.points,
      docsLabel: copy.docsLabel,
      shots: meta.shots.map((shot, idx) => ({
        ...shot,
        alt: copy.shotAlts[idx] ?? '',
      })),
    }
  }),
)

const moreFeatures = computed(() =>
  t.value.more.map((item, idx) => ({
    ...item,
    to: moreFeatureLinks[idx] ?? '/docs',
  })),
)
</script>

<template>
  <main id="main" class="home">
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title" class="hero-title">{{ t.heroTitle }}</h1>
        <p class="hero-lead">{{ t.heroLead }}</p>
        <div class="hero-actions">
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
          <LocaleLink to="/docs" class="btn btn-secondary btn-lg">{{ t.readDocs }}</LocaleLink>
        </div>
        <p class="hero-meta">{{ t.heroMeta }}</p>
      </div>
      <div class="hero-shot">
        <AppScreenshot
          :name="heroShotMeta.name"
          :alt="t.heroShotAlt"
          :todo="heroShotMeta.todo"
          class="window-shot"
          sizes="(max-width: 960px) 100vw, 680px"
          eager
        />
      </div>
    </section>

    <section id="features" class="band" aria-labelledby="features-title">
      <div class="container">
        <header class="section-head">
          <h2 id="features-title" class="section-title">{{ t.featuresTitle }}</h2>
          <p class="section-lead">{{ t.featuresLead }}</p>
        </header>
        <article
          v-for="(item, index) in showcases"
          :id="item.id"
          :key="item.id"
          :class="['showcase', { 'showcase-reverse': index % 2 === 1 }]"
          :aria-labelledby="`${item.id}-title`"
        >
          <div class="showcase-copy">
            <h3 :id="`${item.id}-title`" class="showcase-title">{{ item.title }}</h3>
            <p class="showcase-lead">{{ item.lead }}</p>
            <ul class="plain-list">
              <li v-for="point in item.points" :key="point">{{ point }}</li>
            </ul>
            <code v-if="item.example" class="feature-example">{{ item.example }}</code>
            <p class="showcase-docs">
              <LocaleLink :to="item.docsTo" class="text-link">{{ item.docsLabel }} →</LocaleLink>
            </p>
          </div>
          <div class="showcase-shots" :style="{ maxWidth: item.shots[0]?.maxWidth }">
            <AppScreenshot
              v-for="shot in item.shots"
              :key="shot.name"
              :name="shot.name"
              :alt="shot.alt"
              :todo="shot.todo"
              :aspect="shot.aspect"
              class="window-shot"
              :sizes="`(max-width: 960px) 100vw, ${shot.maxWidth ?? '680px'}`"
            />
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
            <LocaleLink :to="item.to">{{ item.title }}</LocaleLink>
          </dt>
          <dd class="feature-body">
            <p>{{ item.body }}</p>
          </dd>
        </div>
      </dl>
    </section>

    <section id="appearance" class="band" aria-labelledby="appearance-title">
      <div class="container">
        <header class="section-head">
          <h2 id="appearance-title" class="section-title">{{ t.appearanceTitle }}</h2>
          <p class="section-lead">{{ t.appearanceLead }}</p>
        </header>
        <AppScreenshot
          :name="appearanceShotMeta.name"
          :alt="t.appearanceShotAlt"
          :todo="appearanceShotMeta.todo"
          :aspect="appearanceShotMeta.aspect"
          sizes="(max-width: 1200px) 100vw, 1120px"
        />
      </div>
    </section>

    <section id="media" class="section container" aria-labelledby="media-title">
      <header class="section-head">
        <h2 id="media-title" class="section-title">{{ t.mediaTitle }}</h2>
        <p class="section-lead">{{ t.mediaLead }}</p>
      </header>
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
      <p class="media-footnote">{{ t.mediaNote }}</p>
    </section>

    <section id="requirements" class="band" aria-labelledby="specs-title">
      <div class="container specs">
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
  padding-top: var(--header-height);
}

/* Hero: 左に文章、右にアプリ画面 */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 11fr) minmax(0, 13fr);
  gap: var(--space-12);
  align-items: center;
  padding-top: var(--space-16);
  padding-bottom: var(--space-16);
}

.hero-title {
  font-size: var(--text-display);
  font-weight: 600;
  line-height: 1.25;
  margin-bottom: var(--space-5);
  text-wrap: balance;
}

.hero-title:lang(ja) {
  word-break: auto-phrase;
}

.hero-lead {
  font-size: var(--text-body-large);
  color: var(--text-secondary);
  max-width: 34em;
  margin-bottom: var(--space-8);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero-meta {
  margin-top: var(--space-5);
  font-size: var(--text-small);
  color: var(--text-muted);
}

.window-shot {
  overflow: hidden;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-window);
}

/* Sections */
.section {
  padding-top: var(--space-20);
  padding-bottom: var(--space-20);
}

.band {
  padding: var(--space-20) 0;
  background-color: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.section-head {
  margin-bottom: var(--space-10);
}

.section-title {
  font-size: var(--text-title);
  margin-bottom: var(--space-2);
}

.section-lead {
  color: var(--text-secondary);
  max-width: 40em;
}

.sub-title {
  font-size: var(--text-subtitle);
  margin: var(--space-10) 0 var(--space-3);
}

/* そのほかの機能: 罫線で区切った3列 */
.feature-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--space-12);
}

.feature {
  padding: var(--space-6) 0;
  border-top: 1px solid var(--border-subtle);
}

.feature-title {
  font-family: var(--font-display);
  font-size: var(--text-body-large);
  font-weight: 600;
  margin-bottom: var(--space-2);
}

.feature-title a {
  color: var(--text-primary);
}

.feature-title a:hover {
  color: var(--accent-text);
}

.feature-body {
  color: var(--text-secondary);
  font-size: var(--text-small);
}

.feature-body p {
  max-width: 36em;
}

.feature-example {
  display: inline-block;
  margin-top: var(--space-3);
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-small);
  color: var(--text-primary);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  white-space: pre;
  overflow-x: auto;
  max-width: 100%;
}

/* 主な機能: 文章と画面写真を左右交互に */
.showcase {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-12);
  align-items: center;
  padding: var(--space-12) 0;
  border-top: 1px solid var(--border-subtle);
}

/* 左右を入れ替えても、画像の側を広い列にする */
.showcase-reverse {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.showcase-reverse .showcase-copy {
  order: 2;
}

.showcase-title {
  font-size: var(--text-subtitle);
  margin-bottom: var(--space-2);
}

.showcase-lead {
  color: var(--text-secondary);
}

.showcase-docs {
  margin-top: var(--space-5);
  font-size: var(--text-small);
}

.text-link {
  color: var(--accent-text);
}

.text-link:hover {
  text-decoration: underline;
}

.showcase-shots {
  display: grid;
  gap: var(--space-4);
  justify-self: center;
  width: 100%;
}

.plain-list {
  margin-top: var(--space-5);
  padding-left: 1.25em;
  color: var(--text-secondary);
}

.plain-list li + li {
  margin-top: var(--space-1);
}

.spec-list {
  display: grid;
}

.spec {
  display: grid;
  grid-template-columns: 7em minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--border-subtle);
}

.spec dt {
  font-weight: 600;
}

.spec dd {
  color: var(--text-secondary);
}

/* Media table */
.media-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-small);
}

.media-table th,
.media-table td {
  text-align: left;
  vertical-align: top;
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  border-top: 1px solid var(--border-subtle);
}

.media-table thead th {
  font-size: var(--text-caption);
  font-weight: 600;
  color: var(--text-muted);
  border-top: none;
  padding-top: 0;
}

.media-table tbody th {
  font-weight: 600;
  white-space: nowrap;
  width: 8em;
}

.media-table td {
  color: var(--text-primary);
}

.media-note {
  color: var(--text-secondary) !important;
  width: 36%;
}

.media-footnote {
  margin-top: var(--space-4);
  font-size: var(--text-small);
  color: var(--text-muted);
}

.credit {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
  font-size: var(--text-caption);
  color: var(--text-muted);
}

.credit a {
  color: inherit;
  text-decoration: underline;
}

/* Requirements */
.specs {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--space-12);
  align-items: start;
}

.specs .section-lead {
  margin-bottom: var(--space-6);
}

@media (max-width: 960px) {
  .hero,
  .showcase,
  .specs {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-10);
  }

  .hero {
    padding-top: var(--space-12);
    padding-bottom: var(--space-12);
  }

  .feature-list {
    grid-template-columns: minmax(0, 1fr);
  }

  .showcase-reverse .showcase-copy {
    order: 0;
  }
}

@media (max-width: 640px) {
  .section,
  .band {
    padding-top: var(--space-12);
    padding-bottom: var(--space-12);
  }

  .media-table thead {
    display: none;
  }

  .media-table tr {
    display: grid;
    padding: var(--space-4) 0;
    border-top: 1px solid var(--border-subtle);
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
}
</style>
