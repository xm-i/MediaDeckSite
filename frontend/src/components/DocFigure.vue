<script setup lang="ts">
import { computed } from 'vue'
import AppScreenshot from '@/components/AppScreenshot.vue'
import { useLocale } from '@/i18n'
import { findScreenshot } from '@/screenshots'

/**
 * ドキュメント用の画面写真と番号マーカー（Issue #13）。
 * マーカーは画像に焼き込まず、画像に対する位置（%）で HTML として重ねる。
 * 撮り直したときは `markers` の位置を直すだけでよく、すべての言語で同じ番号を使える。
 * 画像がまだないとき、本番ではマーカーと凡例ごと表示しない。
 */
const props = withDefaults(
  defineProps<{
    name: string
    alt: string
    /** 画像がないときの枠に表示する撮影内容（開発中だけ表示） */
    todo?: string
    aspect?: string
    /** マーカーの位置（画像の左上からの %）。配列の順に 1, 2, 3… の番号が付く */
    markers?: { x: number; y: number }[]
    /** 番号ごとの説明（`markers` と同じ順） */
    items?: string[]
    caption?: string
  }>(),
  {
    todo: '',
    aspect: '16 / 10',
    markers: () => [],
    items: () => [],
    caption: '',
  },
)

const { locale } = useLocale()
const visible = computed(
  () => import.meta.env.DEV || findScreenshot(props.name, locale.value) !== undefined,
)
</script>

<template>
  <figure v-if="visible" class="doc-figure">
    <div class="doc-figure-frame">
      <AppScreenshot
        :name="name"
        :alt="alt"
        :todo="todo"
        :aspect="aspect"
        sizes="(max-width: 960px) 100vw, 760px"
      />
      <span
        v-for="(marker, index) in markers"
        :key="index"
        class="doc-figure-marker"
        :style="{ left: `${marker.x}%`, top: `${marker.y}%` }"
        aria-hidden="true"
        >{{ index + 1 }}</span
      >
    </div>
    <figcaption v-if="caption || items.length > 0">
      <p v-if="caption" class="doc-figure-caption">{{ caption }}</p>
      <ol v-if="items.length > 0" class="doc-figure-legend">
        <li v-for="(item, index) in items" :key="index">
          <span class="doc-figure-number" aria-hidden="true">{{ index + 1 }}</span>
          <span>{{ item }}</span>
        </li>
      </ol>
    </figcaption>
  </figure>
</template>

<style scoped>
.doc-figure {
  margin: 24px 0 28px;
}

.doc-figure-frame {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.doc-figure-marker,
.doc-figure-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: var(--accent-primary);
  color: var(--accent-foreground);
  font-size: 0.8125rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.doc-figure-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  border: 2px solid var(--bg-surface);
  box-shadow: var(--shadow-flyout);
  box-sizing: content-box;
}

.doc-figure-caption {
  margin: 12px 0 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.doc-figure-legend {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 8px 16px;
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.doc-figure-legend li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  line-height: 1.5;
}

.doc-figure-number {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  font-size: 0.75rem;
}

@media (max-width: 640px) {
  .doc-figure-marker {
    width: 18px;
    height: 18px;
    font-size: 0.6875rem;
  }
}
</style>
