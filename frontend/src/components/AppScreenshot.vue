<script setup lang="ts">
import { computed } from 'vue'

/**
 * アプリの画面写真。
 * `src/assets/screenshots/<name>.png` を置くと、ビルド時に幅違いの WebP（srcset）に変換して表示する。
 * まだ画像がない場合、開発中は撮影内容のメモを枠として表示し、本番ビルドでは何も表示しない。
 */
interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

const pictures = import.meta.glob<Picture>('../assets/screenshots/*.png', {
  query: '?w=480;800;1200;1600;2400&format=webp&withoutEnlargement&as=picture',
  import: 'default',
  eager: true,
})

const props = withDefaults(
  defineProps<{
    /** ファイル名（拡張子なし） */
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

const picture = computed(() => pictures[`../assets/screenshots/${props.name}.png`])
const showPlaceholder = import.meta.env.DEV
</script>

<template>
  <picture v-if="picture" class="screenshot">
    <source
      v-for="(srcset, type) in picture.sources"
      :key="type"
      :type="`image/${type}`"
      :srcset="srcset"
      :sizes="sizes"
    />
    <img
      :src="picture.img.src"
      :alt="alt"
      :width="picture.img.w"
      :height="picture.img.h"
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
