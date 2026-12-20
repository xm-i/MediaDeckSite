<script setup lang="ts">
import { computed } from 'vue'
import { useLocale, type Locale } from '@/i18n'
import { RELEASES_URL } from '@/links'
import { formatReleaseDate, releases } from '@/data/releases'

const messages: Record<
  Locale,
  { title: string; lead: string; released: string; onGitHub: string; untranslated: string }
> = {
  ja: {
    title: '更新履歴',
    lead: 'MediaDeck の各バージョンで追加・変更された内容です。',
    released: '公開',
    onGitHub: 'GitHub で見る',
    untranslated: 'この版の更新内容は英語のみです。',
  },
  en: {
    title: 'Changelog',
    lead: 'What was added and changed in each version of MediaDeck.',
    released: 'Released',
    onGitHub: 'View on GitHub',
    untranslated: 'The notes for this version are available in Japanese only.',
  },
}

const { locale } = useLocale()
const t = computed(() => messages[locale.value])

/** 表示中の言語の本文がなければ、もう一方の言語の本文を出す */
const entries = computed(() =>
  releases.map((release) => {
    const own = release.bodyHtml[locale.value]
    const other = release.bodyHtml[locale.value === 'ja' ? 'en' : 'ja']
    return {
      ...release,
      html: own || other,
      isFallback: !own && !!other,
      date: formatReleaseDate(release.publishedAt),
    }
  }),
)
</script>

<template>
  <main id="main" class="page page-narrow container">
    <h1 class="page-title">{{ t.title }}</h1>
    <p class="page-lead">
      {{ t.lead }}
      <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer" class="text-link">{{
        t.onGitHub
      }}</a>
    </p>

    <article v-for="entry in entries" :key="entry.tag" class="release">
      <header class="release-head">
        <h2 :id="entry.tag" class="release-title">{{ entry.tag }}</h2>
        <p class="release-meta">
          <time :datetime="entry.publishedAt">{{ t.released }} {{ entry.date }}</time>
          ・
          <a :href="entry.url" target="_blank" rel="noopener noreferrer">{{ t.onGitHub }}</a>
        </p>
      </header>
      <p v-if="entry.isFallback" class="fallback-note">{{ t.untranslated }}</p>
      <!-- 本文は開発者自身の GitHub Releases をビルド時に Markdown から変換したもの（生の HTML は通さない） -->
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="prose release-body" v-html="entry.html"></div>
    </article>
  </main>
</template>

<style scoped>
.text-link {
  color: var(--accent-text);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.release {
  padding: var(--space-10) 0;
  border-top: 1px solid var(--border-subtle);
}

.release-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin-bottom: var(--space-4);
}

.release-title {
  font-size: var(--text-title);
  scroll-margin-top: calc(var(--header-height) + var(--space-6));
}

.release-meta {
  font-size: var(--text-small);
  color: var(--text-muted);
}

.release-meta a {
  color: var(--text-secondary);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.fallback-note {
  font-size: var(--text-small);
  color: var(--text-muted);
  margin-bottom: var(--space-3);
}

.release-body :deep(h3) {
  font-size: var(--text-body-large);
  margin: var(--space-6) 0 var(--space-2);
  padding: 0;
  border: 0;
}
</style>
