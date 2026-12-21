<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/i18n'
import { RELEASES_URL } from '@/links'
import { formatReleaseDate, releases } from '@/data/releases'

const { locale, messages } = useLocale()
const t = computed(() => messages.value.changelog)

/**
 * GitHub Releases は英・日の 2 言語運用のため、
 * ja は日本語（なければ英語＋注記）、en は英語（なければ日本語＋注記）、
 * それ以外の 9 言語は英語（なければ日本語）を注記付きで表示する。
 */
const entries = computed(() =>
  releases.map((release) => {
    const isJa = locale.value === 'ja'
    const isEn = locale.value === 'en'
    if (isJa) {
      const hasOwn = !!release.bodyHtml.ja
      return {
        ...release,
        html: hasOwn ? release.bodyHtml.ja : release.bodyHtml.en,
        isFallback: !hasOwn && !!release.bodyHtml.en,
        fallbackNote: t.value.untranslatedEnOnly,
        date: formatReleaseDate(release.publishedAt),
      }
    }
    if (isEn) {
      const hasOwn = !!release.bodyHtml.en
      return {
        ...release,
        html: hasOwn ? release.bodyHtml.en : release.bodyHtml.ja,
        isFallback: !hasOwn && !!release.bodyHtml.ja,
        fallbackNote: t.value.untranslatedJaOnly,
        date: formatReleaseDate(release.publishedAt),
      }
    }
    const useEn = !!release.bodyHtml.en
    return {
      ...release,
      html: useEn ? release.bodyHtml.en : release.bodyHtml.ja,
      isFallback: !!(release.bodyHtml.en || release.bodyHtml.ja),
      fallbackNote: useEn ? t.value.untranslatedEnOnly : t.value.untranslatedJaOnly,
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
      <p v-if="entry.isFallback" class="fallback-note">{{ entry.fallbackNote }}</p>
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
