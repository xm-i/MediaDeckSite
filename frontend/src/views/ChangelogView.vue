<script setup lang="ts">
import { computed } from 'vue'
import { LOCALE_CONFIGS, useLocale } from '@/i18n'
import { RELEASES_URL } from '@/links'
import { getLoadedReleaseNotes } from '@/data/changelog'
import { formatReleaseDate, releases } from '@/data/releases'

const { locale, localeConfig, messages } = useLocale()
const t = computed(() => messages.value.changelog)
const separator = computed(() => messages.value.common.separator)

/**
 * 表示中の言語の更新内容を並べる。訳がない版には英語か日本語の本文が入っているので、注記を付ける。
 * 本文には実際に表示する言語の lang を付ける（読み上げやフォントをページの言語に引きずらせない）。
 */
const entries = computed(() => {
  const notes = getLoadedReleaseNotes(locale.value)
  return releases.map((release) => {
    const note = notes[release.tag]
    const isFallback = !!note && note.lang !== locale.value
    return {
      ...release,
      html: note?.html ?? '',
      htmlLang: LOCALE_CONFIGS[note?.lang ?? locale.value].bcp47,
      isFallback,
      fallbackNote: note?.lang === 'ja' ? t.value.untranslatedJaOnly : t.value.untranslatedEnOnly,
      date: formatReleaseDate(release.publishedAt, localeConfig.value.bcp47),
    }
  })
})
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
          <time :datetime="entry.publishedAt">{{ t.released(entry.date) }}</time>
          {{ separator }}
          <a :href="entry.url" target="_blank" rel="noopener noreferrer">{{ t.onGitHub }}</a>
        </p>
      </header>
      <p v-if="entry.isFallback" class="fallback-note">{{ entry.fallbackNote }}</p>
      <!-- 本文は開発者自身の GitHub Releases と CHANGELOG をビルド時に Markdown から変換したもの（生の HTML は通さない） -->
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="prose release-body" :lang="entry.htmlLang" v-html="entry.html"></div>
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
