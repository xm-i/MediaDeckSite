<script setup lang="ts">
import { computed } from 'vue'
import { useLocale, type Locale } from '@/i18n'

const messages: Record<
  Locale,
  { title: string; body: string; home: string; docs: string; feedback: string }
> = {
  ja: {
    title: 'ページが見つかりません',
    body: 'お探しのページは移動または削除された可能性があります。URL をご確認いただくか、下のリンクからお進みください。',
    home: 'トップページ',
    docs: 'ドキュメント',
    feedback: 'フィードバック',
  },
  en: {
    title: 'Page not found',
    body: 'The page you are looking for may have been moved or removed. Check the URL, or use one of the links below.',
    home: 'Home',
    docs: 'Documentation',
    feedback: 'Feedback',
  },
}

const { locale } = useLocale()
const t = computed(() => messages[locale.value])
</script>

<template>
  <main id="main" class="not-found container">
    <p class="code" aria-hidden="true">404</p>
    <h1>{{ t.title }}</h1>
    <p class="body">{{ t.body }}</p>
    <nav class="links">
      <router-link to="/" class="btn btn-primary btn-md">{{ t.home }}</router-link>
      <router-link to="/docs" class="btn btn-secondary btn-md">{{ t.docs }}</router-link>
      <router-link to="/feedback" class="btn btn-secondary btn-md">{{ t.feedback }}</router-link>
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
