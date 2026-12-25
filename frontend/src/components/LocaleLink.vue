<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/i18n'

/** 現在の言語プレフィックスを自動で付けて遷移する内部リンク */
const props = defineProps<{
  to: string
}>()

const { toLocalePath } = useLocale()
const resolvedTo = computed(() => toLocalePath(props.to))
</script>

<template>
  <router-link :to="resolvedTo"><slot /></router-link>
</template>
