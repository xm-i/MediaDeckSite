<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { LOCALE_LIST, localePath, resolvePreferredLocale, saveLocale, useLocale } from '@/i18n'

/**
 * 言語プレフィックスなしの入口（`/` および旧 URL）から、
 * 優先言語（?lang= > localStorage > ブラウザ言語 > 既定言語）のページへ振り分ける。
 * JS 無効環境やクローラー向けに全有効言語へのリンクも描画する。
 */
const route = useRoute()
const router = useRouter()
const { messages } = useLocale()

const logicalPath = computed(() =>
  typeof route.meta.logicalPath === 'string' ? route.meta.logicalPath : '/',
)

onMounted(() => {
  const preferred = resolvePreferredLocale(window.location.search)
  const query = { ...route.query }
  delete query.lang
  void router.replace({
    path: localePath(preferred, logicalPath.value),
    query,
    hash: route.hash,
  })
})
</script>

<template>
  <main id="main" class="redirect-page container">
    <h1 class="redirect-title">{{ messages.common.redirect.title }}</h1>
    <p class="redirect-lead">{{ messages.common.redirect.chooseLanguage }}</p>
    <ul class="redirect-langs">
      <li v-for="item in LOCALE_LIST" :key="item.code">
        <router-link
          :to="localePath(item.code, logicalPath)"
          :lang="item.bcp47"
          :hreflang="item.bcp47"
          class="btn btn-secondary btn-md"
          @click="saveLocale(item.code)"
        >
          {{ item.nativeName }}
        </router-link>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.redirect-page {
  padding-top: calc(var(--header-height) + var(--space-20));
  padding-bottom: var(--space-20);
  max-width: 720px;
}

.redirect-title {
  font-size: var(--text-display);
  margin-bottom: var(--space-3);
}

.redirect-lead {
  color: var(--text-secondary);
  margin-bottom: var(--space-6);
}

.redirect-langs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  list-style: none;
  padding: 0;
  margin: 0;
}
</style>
