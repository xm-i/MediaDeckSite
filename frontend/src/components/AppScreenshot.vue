<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useLocale } from '@/i18n'
import { findScreenshot } from '@/screenshots'

/**
 * アプリの画面写真。画像の置き方は `src/screenshots.ts` を参照。
 * - `theme` で OS 追従（`auto`）またはライト／ダークの強制表示を選べる
 * - `zoomable` を指定するとネイティブ `<dialog>` による軽量ライトボックスで実寸確認できる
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
    /** 表示テーマ（既定: OS 設定に追従） */
    theme?: 'auto' | 'light' | 'dark'
    /** クリックでライトボックス拡大を有効にするか */
    zoomable?: boolean
  }>(),
  {
    sizes: '(max-width: 960px) 100vw, 720px',
    todo: '',
    aspect: '16 / 10',
    eager: false,
    theme: 'auto',
    zoomable: false,
  },
)

const { locale, messages } = useLocale()
const ui = computed(() => messages.value.common.screenshotUi)
const screenshot = computed(() => findScreenshot(props.name, locale.value))
const showPlaceholder = import.meta.env.DEV

const activePicture = computed(() => {
  if (!screenshot.value) return undefined
  if (props.theme === 'dark') {
    return screenshot.value.dark ?? screenshot.value.light
  }
  return screenshot.value.light
})

const useAutoDark = computed(() => props.theme === 'auto' && Boolean(screenshot.value?.dark))

const dialogRef = ref<HTMLDialogElement | null>(null)
const isLightboxOpen = ref(false)

const openLightbox = async () => {
  if (!props.zoomable || !activePicture.value) return
  isLightboxOpen.value = true
  await nextTick()
  if (dialogRef.value && !dialogRef.value.open) {
    dialogRef.value.showModal()
  }
}

const closeLightbox = () => {
  dialogRef.value?.close()
}

const handleDialogClick = (event: MouseEvent) => {
  if (event.target === dialogRef.value) {
    closeLightbox()
  }
}

const handleDialogClose = () => {
  isLightboxOpen.value = false
}
</script>

<template>
  <div v-if="screenshot && activePicture" class="screenshot-root">
    <button
      v-if="zoomable"
      type="button"
      class="screenshot-trigger"
      :aria-label="`${alt} (${ui.expandLabel})`"
      @click="openLightbox"
    >
      <picture :key="theme" class="screenshot">
        <template v-if="useAutoDark && screenshot.dark">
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
          v-for="(srcset, type) in activePicture.sources"
          :key="type"
          :type="`image/${type}`"
          :srcset="srcset"
          :sizes="sizes"
        />
        <img
          :src="activePicture.img.src"
          :alt="alt"
          :width="activePicture.img.w"
          :height="activePicture.img.h"
          :loading="eager ? 'eager' : 'lazy'"
          :fetchpriority="eager ? 'high' : undefined"
          decoding="async"
        />
      </picture>
      <span class="zoom-hint" aria-hidden="true">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M15 3h6v6" />
          <path d="M9 21H3v-6" />
          <path d="m21 3-7 7" />
          <path d="m3 21 7-7" />
        </svg>
      </span>
    </button>

    <picture v-else :key="theme" class="screenshot">
      <template v-if="useAutoDark && screenshot.dark">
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
        v-for="(srcset, type) in activePicture.sources"
        :key="type"
        :type="`image/${type}`"
        :srcset="srcset"
        :sizes="sizes"
      />
      <img
        :src="activePicture.img.src"
        :alt="alt"
        :width="activePicture.img.w"
        :height="activePicture.img.h"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
      />
    </picture>

    <dialog
      v-if="zoomable"
      ref="dialogRef"
      class="lightbox-dialog"
      :aria-label="alt"
      @click="handleDialogClick"
      @close="handleDialogClose"
    >
      <div v-if="isLightboxOpen" class="lightbox-frame">
        <div class="lightbox-bar">
          <p class="lightbox-caption">{{ alt }}</p>
          <button
            type="button"
            class="lightbox-close"
            :aria-label="ui.closeLabel"
            @click="closeLightbox"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div class="lightbox-media">
          <picture :key="`lightbox-${theme}`" class="lightbox-picture">
            <template v-if="useAutoDark && screenshot.dark">
              <source
                v-for="(srcset, type) in screenshot.dark.sources"
                :key="`lb-dark-${type}`"
                media="(prefers-color-scheme: dark)"
                :type="`image/${type}`"
                :srcset="srcset"
                sizes="95vw"
              />
            </template>
            <source
              v-for="(srcset, type) in activePicture.sources"
              :key="`lb-${type}`"
              :type="`image/${type}`"
              :srcset="srcset"
              sizes="95vw"
            />
            <img
              :src="activePicture.img.src"
              :alt="alt"
              :width="activePicture.img.w"
              :height="activePicture.img.h"
              loading="eager"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </dialog>
  </div>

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
.screenshot-root {
  display: block;
  position: relative;
}

.screenshot {
  display: block;
}

.screenshot img {
  display: block;
  width: 100%;
  height: auto;
}

.screenshot-trigger {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: zoom-in;
  border-radius: inherit;
  text-align: left;
}

.screenshot-trigger:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: -2px;
}

.zoom-hint {
  position: absolute;
  right: var(--space-3);
  bottom: var(--space-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  background-color: var(--bg-acrylic-strong);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  backdrop-filter: blur(12px) saturate(140%);
  border: 1px solid var(--border-window);
  box-shadow: var(--shadow-card);
  opacity: 0;
  transform: translateY(4px);
  pointer-events: none;
  transition:
    opacity var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-out);
}

.screenshot-trigger:hover .zoom-hint,
.screenshot-trigger:focus-visible .zoom-hint {
  opacity: 1;
  transform: translateY(0);
}

/* Native <dialog> lightbox */
.lightbox-dialog {
  padding: 0;
  margin: auto;
  border: 0;
  background: transparent;
  max-width: min(95vw, 1600px);
  max-height: 92vh;
  max-height: 92dvh;
  overflow: visible;
  color: var(--text-primary);
}

.lightbox-dialog::backdrop {
  background-color: var(--lightbox-backdrop);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.lightbox-frame {
  display: flex;
  flex-direction: column;
  max-width: min(95vw, 1600px);
  max-height: 92vh;
  max-height: 92dvh;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background-color: var(--bg-acrylic-strong);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  backdrop-filter: blur(24px) saturate(160%);
  border: 1px solid var(--border-window);
  box-shadow: var(--shadow-window);
}

.lightbox-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4);
  border-bottom: 1px solid var(--border-subtle);
}

.lightbox-caption {
  font-size: var(--text-small);
  color: var(--text-secondary);
  line-height: 1.4;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.lightbox-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-press) var(--ease-out);
}

.lightbox-close:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.lightbox-close:active {
  background-color: var(--fill-pressed);
  transform: scale(0.95);
}

.lightbox-close:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: -2px;
}

.lightbox-media {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3);
  background-color: var(--bg-stage-well);
  overflow: auto;
}

.lightbox-picture {
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-picture img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: calc(92vh - 96px);
  max-height: calc(92dvh - 96px);
  object-fit: contain;
  border-radius: var(--radius-sm);
}

@media (hover: none) {
  .zoom-hint {
    opacity: 0.92;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .zoom-hint {
    transform: none;
  }

  .lightbox-close:active {
    transform: none;
  }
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
