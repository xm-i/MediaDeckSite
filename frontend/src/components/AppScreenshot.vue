<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '@/i18n'
import { findScreenshot } from '@/screenshots'

/**
 * アプリの画面写真。画像の置き方は `src/screenshots.ts` を参照。
 * まだ画像がない場合、開発中は撮影内容のメモを枠として表示し、本番ビルドでは何も表示しない。
 */
const props = withDefaults(
  defineProps<{
    /** ファイル名（拡張子・言語・テーマの接尾辞なし） */
    name: string
    alt: string
    /** 表示幅の目安（`sizes` 属性） */
    sizes?: string
    /** 画像がないときの枠に表示する撮影内容 */
    todo?: string
    /** 縦横比（画像がないときの枠用。例: '16 / 10'） */
    aspect?: string
    eager?: boolean
  }>(),
  {
    sizes: '(max-width: 960px) 100vw, 720px',
    todo: '',
    aspect: '16 / 10',
    eager: false,
  },
)

const { locale } = useLocale()
const screenshot = computed(() => findScreenshot(props.name, locale.value))
const showPlaceholder = import.meta.env.DEV
</script>

<template>
  <picture v-if="screenshot" class="screenshot">
    <template v-if="screenshot.dark">
      <source
        v-for="(srcset, type) in screenshot.dark.sources"
        :key="`dark-${type}`"
        media="(prefers-color-scheme: dark)"
        :type="`image/${type}`"
        :srcset="srcset"
        :sizes="sizes"
      />
    </template>
    <source
      v-for="(srcset, type) in screenshot.light.sources"
      :key="type"
      :type="`image/${type}`"
      :srcset="srcset"
      :sizes="sizes"
    />
    <img
      :src="screenshot.light.img.src"
      :alt="alt"
      :width="screenshot.light.img.w"
      :height="screenshot.light.img.h"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    />
  </picture>
  <div
    v-else-if="showPlaceholder"
    class="screenshot-placeholder"
    :style="{ aspectRatio: aspect }"
    role="img"
    :aria-label="alt"
  >
    <span class="placeholder-name">{{ name }}.png</span>
    <span v-if="todo" class="placeholder-todo">{{ todo }}</span>
  </div>
</template>

<style scoped>
.screenshot {
  display: block;
}

.screenshot img {
  display: block;
  width: 100%;
  height: auto;
}

.screenshot-placeholder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-6);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
  background-color: var(--fill-hover);
  color: var(--text-secondary);
  font-size: var(--text-small);
}

.placeholder-name {
  font-family: var(--font-mono);
  color: var(--text-primary);
}
</style>
