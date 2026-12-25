<script setup lang="ts">
import { computed } from 'vue'
import { docDiagrams, type DocDiagramName } from '@/docs/diagrams'

/**
 * ドキュメント用の図（Mermaid からビルド時に SVG 化したもの。Issue #15）。
 * 図は全言語共通で `src/docs/diagrams.ts` に登録し、Markdown からは翻訳が必要な alt / caption だけを渡す。
 * 図を押すと実寸の SVG を新しいタブで開く。幅の狭い画面では縮めすぎず横にスクロールさせる。
 */
const props = withDefaults(
  defineProps<{
    name: DocDiagramName
    alt: string
    /** `{version}` は `docDiagrams[name].version` に置き換える */
    caption?: string
  }>(),
  {
    caption: '',
  },
)

const diagram = computed(() => docDiagrams[props.name])
const resolvedCaption = computed(() =>
  props.caption.replaceAll('{version}', String(diagram.value.version ?? '')),
)
</script>

<template>
  <figure class="doc-diagram">
    <div class="doc-diagram-frame">
      <a :href="diagram.src" target="_blank" rel="noopener" class="doc-diagram-link">
        <img
          :src="diagram.src"
          :alt="alt"
          :width="diagram.width"
          :height="diagram.height"
          loading="lazy"
          decoding="async"
        />
      </a>
    </div>
    <figcaption v-if="resolvedCaption">
      <p class="doc-diagram-caption">{{ resolvedCaption }}</p>
    </figcaption>
  </figure>
</template>

<style scoped>
.doc-diagram {
  margin: 24px 0 28px;
}

.doc-diagram-frame {
  /* 図の min-width で本文の列が広がらないよう、枠の幅を中身から切り離して横スクロールにする */
  contain: inline-size;
  overflow-x: auto;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background-color: var(--bg-surface);
}

.doc-diagram-link {
  display: block;
  border-radius: var(--radius-md);
}

.doc-diagram-link:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: -2px;
}

.doc-diagram img {
  display: block;
  width: 100%;
  min-width: 640px;
  height: auto;
}

.doc-diagram-caption {
  margin: 12px 0 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}
</style>
