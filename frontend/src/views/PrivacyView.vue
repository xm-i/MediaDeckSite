<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/i18n'

const { messages } = useLocale()
const meta = computed(() => messages.value.contentMeta.privacy)
</script>

<template>
  <main id="main" class="page page-narrow container">
    <h1 class="page-title">{{ meta.title }}</h1>
    <p class="page-lead">{{ meta.lead }}</p>
    <div class="prose">
      <router-view />
    </div>
  </main>
</template>
