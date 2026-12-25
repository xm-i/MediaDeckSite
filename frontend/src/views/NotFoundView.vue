<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import LocaleLink from '@/components/LocaleLink.vue'
import {
  DEFAULT_LOCALE,
  ensureLocaleLoaded,
  resolvePreferredLocale,
  setNotFoundFallbackLocale,
  stripLocalePrefix,
  useLocale,
} from '@/i18n'

const route = useRoute()
const { messages } = useLocale()
const t = computed(() => messages.value.common.notFound)

onMounted(async () => {
  // パスに有効言語プレフィックスがない場合、クライアント側で優先言語に合わせてページ全体の表示文言を切り替える
  if (!stripLocalePrefix(route.path).locale) {
    const preferred = resolvePreferredLocale(window.location.search)
    if (preferred !== DEFAULT_LOCALE) {
      await ensureLocaleLoaded(preferred)
      setNotFoundFallbackLocale(preferred)
    }
  }
})

onUnmounted(() => {
  setNotFoundFallbackLocale(undefined)
})
</script>

<template>
  <main id="main" class="not-found container">
    <p class="code" aria-hidden="true">404</p>
    <h1>{{ t.title }}</h1>
    <p class="body">{{ t.body }}</p>
    <nav class="links">
      <LocaleLink to="/" class="btn btn-primary btn-md">{{ t.home }}</LocaleLink>
      <LocaleLink to="/docs" class="btn btn-secondary btn-md">{{ t.docs }}</LocaleLink>
      <LocaleLink to="/feedback" class="btn btn-secondary btn-md">{{ t.feedback }}</LocaleLink>
    </nav>
  </main>
</template>

<style scoped>
.not-found {
  padding-top: calc(var(--header-height) + var(--space-20));
  padding-bottom: var(--space-20);
  max-width: 720px;
}

.code {
  font-size: var(--text-title);
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: var(--space-2);
}

h1 {
  font-size: var(--text-display);
  margin-bottom: var(--space-4);
}

.body {
  color: var(--text-secondary);
  margin-bottom: var(--space-8);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
