<script setup lang="ts">
import { computed } from 'vue'
import LocaleLink from '@/components/LocaleLink.vue'
import { useLocale } from '@/i18n'
import { GITHUB_URL, PORTABLE_ZIP_URL, RELEASES_URL, STORE_URL } from '@/links'
import { formatReleaseDate, latestRelease } from '@/data/releases'

const { localeConfig, messages } = useLocale()
const t = computed(() => messages.value.download)
const separator = computed(() => messages.value.common.separator)
const latestText = computed(() => {
  if (!latestRelease) return ''
  const date = formatReleaseDate(latestRelease.publishedAt, localeConfig.value.bcp47)
  return t.value.latest(latestRelease.tag, date)
})
</script>

<template>
  <main id="main" class="page container">
    <h1 class="page-title">{{ t.title }}</h1>
    <p class="page-lead">
      {{ t.lead }}
      <template v-if="latestText">
        <br />
        <span class="latest">{{ latestText }}</span>
        {{ separator }}
        <LocaleLink to="/changelog" class="text-link">{{ t.changelog }}</LocaleLink>
      </template>
    </p>

    <div class="options">
      <section class="option" aria-labelledby="store-title">
        <h2 id="store-title" class="option-title">
          {{ t.storeTitle }}
          <span class="badge">{{ t.storeRecommended }}</span>
        </h2>
        <a
          :href="STORE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-lg"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z" />
          </svg>
          {{ t.storeButton }}
        </a>
        <ul class="points">
          <li v-for="point in t.storePoints" :key="point">{{ point }}</li>
        </ul>
      </section>

      <section class="option" aria-labelledby="portable-title">
        <h2 id="portable-title" class="option-title">{{ t.portableTitle }}</h2>
        <div class="buttons">
          <a :href="PORTABLE_ZIP_URL.x64" class="btn btn-secondary btn-lg">{{ t.portableX64 }}</a>
          <a :href="PORTABLE_ZIP_URL.arm64" class="btn btn-secondary btn-lg">{{
            t.portableArm64
          }}</a>
        </div>
        <p class="hint">{{ t.archHint }}</p>
        <ul class="points">
          <li v-for="point in t.portablePoints" :key="point">{{ point }}</li>
        </ul>
      </section>
    </div>

    <div class="prose details">
      <h2>{{ t.smartScreenTitle }}</h2>
      <p>{{ t.smartScreenBody }}</p>
      <ol>
        <li v-for="step in t.smartScreenSteps" :key="step">{{ step }}</li>
      </ol>

      <h2>{{ t.requirementsTitle }}</h2>
      <table>
        <tbody>
          <tr v-for="row in t.requirements" :key="row.label">
            <th scope="row">{{ row.label }}</th>
            <td>{{ row.value }}</td>
          </tr>
        </tbody>
      </table>

      <h2>{{ t.sourceTitle }}</h2>
      <p>{{ t.sourceBody }}</p>
      <p>
        <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer">{{ t.sourceLink }}</a>
        {{ separator }}
        <a :href="RELEASES_URL" target="_blank" rel="noopener noreferrer">{{ t.olderLink }}</a>
      </p>
    </div>
  </main>
</template>

<style scoped>
.latest {
  color: var(--text-primary);
}

.text-link {
  color: var(--accent-text);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}

.option {
  padding: var(--space-8);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.option-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  font-size: var(--text-subtitle);
  margin-bottom: var(--space-6);
}

.badge {
  font-size: var(--text-caption);
  font-weight: 600;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  color: var(--accent-text);
  background-color: var(--accent-subtle);
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hint {
  margin-top: var(--space-3);
  font-size: var(--text-small);
  color: var(--text-muted);
}

.points {
  margin-top: var(--space-6);
  padding-left: 1.25em;
  color: var(--text-secondary);
}

.points li + li {
  margin-top: var(--space-1);
}

.details {
  margin-top: var(--space-4);
}

@media (max-width: 860px) {
  .options {
    grid-template-columns: minmax(0, 1fr);
  }

  .option {
    padding: var(--space-6);
  }
}
</style>
