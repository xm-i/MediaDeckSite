<script setup lang="ts">
import { computed } from 'vue'

/**
 * 翻訳文中の `{slotName}` プレースホルダーへ名前付きスロットを安全に差し込む。
 * 語順が言語ごとに変わっても文を連結せずにリンクなどを埋め込める（v-html 不使用）。
 */
const props = defineProps<{
  template: string
}>()

type Part = { type: 'text'; value: string } | { type: 'slot'; name: string }

const parts = computed<Part[]>(() => {
  const result: Part[] = []
  const re = /\{([a-zA-Z0-9_]+)\}/g
  let lastIndex = 0
  let match: RegExpExecArray | null = re.exec(props.template)

  while (match !== null) {
    if (match.index > lastIndex) {
      result.push({ type: 'text', value: props.template.slice(lastIndex, match.index) })
    }
    const slotName = match[1]
    if (slotName) {
      result.push({ type: 'slot', name: slotName })
    }
    lastIndex = match.index + match[0].length
    match = re.exec(props.template)
  }

  if (lastIndex < props.template.length) {
    result.push({ type: 'text', value: props.template.slice(lastIndex) })
  }
  return result
})
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <template v-if="part.type === 'text'">{{ part.value }}</template>
    <slot v-else :name="part.name" />
  </template>
</template>
