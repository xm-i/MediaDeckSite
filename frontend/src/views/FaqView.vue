<script setup lang="ts">
import { computed } from 'vue'
import LocaleLink from '@/components/LocaleLink.vue'
import { useLocale } from '@/i18n'
import { ISSUES_URL } from '@/links'

const { messages } = useLocale()
const t = computed(() => messages.value.faq)
const separator = computed(() => messages.value.common.separator)
</script>

<template>
  <main id="main" class="page page-narrow container">
    <h1 class="page-title">{{ t.title }}</h1>
    <p class="page-lead">{{ t.lead }}</p>

    <nav class="toc" :aria-label="t.title">
      <ul>
        <li v-for="group in t.groups" :key="group.title">
          <span class="toc-group">{{ group.title }}</span>
          <ul>
            <li v-for="item in group.items" :key="item.id">
              <a :href="`#${item.id}`">{{ item.q }}</a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <div class="prose">
      <section v-for="group in t.groups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <div v-for="item in group.items" :key="item.id" class="faq-item">
          <h3 :id="item.id">{{ item.q }}</h3>
          <p v-for="(paragraph, index) in item.a" :key="index">{{ paragraph }}</p>
          <p v-if="item.id === 'store-or-zip' || item.id === 'smartscreen'">
            <LocaleLink to="/download">{{ t.downloadLink }}</LocaleLink>
          </p>
        </div>
      </section>
      <p class="more">
        {{ t.more }}
        <LocaleLink to="/feedback">{{ t.feedbackLink }}</LocaleLink>
        {{ separator }}
        <a :href="ISSUES_URL" target="_blank" rel="noopener noreferrer">GitHub Issues</a>
      </p>
    </div>
  </main>
</template>

<style scoped>
.toc {
  padding: var(--space-6);
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  font-size: var(--text-small);
}

.toc ul {
  list-style: none;
}

.toc > ul {
  display: grid;
  gap: var(--space-4);
}

.toc-group {
  display: block;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
}

.toc a {
  color: var(--text-secondary);
}

.toc a:hover {
  color: var(--accent-text);
  text-decoration: underline;
}

.faq-item h3 {
  scroll-margin-top: calc(var(--header-height) + var(--space-6));
}

.more {
  margin-top: var(--space-12);
}
</style>
