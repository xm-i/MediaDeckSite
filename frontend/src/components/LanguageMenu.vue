<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import { useRoute } from 'vue-router'
import { LOCALE_LIST, useLocale, type Locale } from '@/i18n'

const props = withDefaults(
  defineProps<{
    variant?: 'dropdown' | 'mobile'
  }>(),
  {
    variant: 'dropdown',
  },
)

const emit = defineEmits<{
  select: [locale: Locale]
}>()

const route = useRoute()
const { locale, localeConfig, messages, switchLocalePath, saveLocale } = useLocale()

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const panelId = useId()

const t = computed(() => messages.value.common)

const getOptionElements = (): HTMLElement[] =>
  listRef.value ? [...listRef.value.querySelectorAll<HTMLElement>('a.lang-option')] : []

const closeMenu = (restoreFocus = false) => {
  if (!isOpen.value) return
  isOpen.value = false
  if (restoreFocus) {
    triggerRef.value?.focus()
  }
}

const toggleMenu = async () => {
  isOpen.value = !isOpen.value
  if (isOpen.value && props.variant === 'dropdown') {
    await nextTick()
    const current =
      listRef.value?.querySelector<HTMLElement>('a.lang-option[aria-current="true"]') ??
      getOptionElements()[0]
    current?.focus()
  }
}

const handleSelect = (next: Locale) => {
  saveLocale(next)
  isOpen.value = false
  emit('select', next)
}

const onTriggerKeydown = async (e: KeyboardEvent) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (!isOpen.value) {
      isOpen.value = true
      await nextTick()
    }
    const items = getOptionElements()
    if (items.length === 0) return
    const target = e.key === 'ArrowDown' ? items[0] : items[items.length - 1]
    target?.focus()
  } else if (e.key === 'Escape') {
    closeMenu(true)
  }
}

const onListKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    closeMenu(true)
    return
  }
  const items = getOptionElements()
  if (items.length === 0) return
  const activeIndex = items.findIndex((el) => el === document.activeElement)
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    const next = items[(activeIndex + 1) % items.length]
    next?.focus()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    const prev = items[(activeIndex - 1 + items.length) % items.length]
    prev?.focus()
  } else if (e.key === 'Home') {
    e.preventDefault()
    items[0]?.focus()
  } else if (e.key === 'End') {
    e.preventDefault()
    items[items.length - 1]?.focus()
  }
}

/** Tab キーでメニューの外へフォーカスが移ったら閉じる（クリックで外れた場合は handleOutsidePointer が閉じる） */
const handleFocusOut = (e: FocusEvent) => {
  if (props.variant !== 'dropdown' || !isOpen.value) return
  const next = e.relatedTarget as Node | null
  if (!next || rootRef.value?.contains(next)) return
  closeMenu(false)
}

const handleOutsidePointer = (e: MouseEvent) => {
  if (props.variant !== 'dropdown' || !isOpen.value) return
  const target = e.target as Node | null
  if (rootRef.value && target && !rootRef.value.contains(target)) {
    closeMenu(false)
  }
}

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  },
)

onMounted(() => {
  document.addEventListener('mousedown', handleOutsidePointer)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleOutsidePointer)
})
</script>

<template>
  <div ref="rootRef" :class="['lang-menu', `lang-menu-${variant}`]" @focusout="handleFocusOut">
    <button
      ref="triggerRef"
      type="button"
      :class="variant === 'dropdown' ? 'lang-trigger' : 'mobile-lang-trigger'"
      :aria-expanded="isOpen"
      :aria-controls="panelId"
      :aria-label="`${t.selectLanguageLabel}: ${localeConfig.nativeName}`"
      @click="toggleMenu"
      @keydown="onTriggerKeydown"
    >
      <span class="lang-trigger-main">
        <svg
          class="lang-icon"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
        <span v-if="variant === 'mobile'" class="mobile-lang-heading">{{ t.languageLabel }}</span>
        <span class="lang-current" :lang="localeConfig.bcp47">{{ localeConfig.nativeName }}</span>
      </span>
      <svg
        :class="['lang-chevron', { 'is-open': isOpen }]"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    <transition :name="variant === 'dropdown' ? 'lang-pop' : 'lang-expand'">
      <nav
        v-if="isOpen"
        :id="panelId"
        ref="listRef"
        :class="variant === 'dropdown' ? 'lang-popover' : 'mobile-lang-panel'"
        :aria-label="t.selectLanguageLabel"
        @keydown="onListKeydown"
      >
        <ul :class="variant === 'dropdown' ? 'lang-list' : 'mobile-lang-list'">
          <li v-for="item in LOCALE_LIST" :key="item.code">
            <router-link
              :to="switchLocalePath(item.code)"
              :lang="item.bcp47"
              :hreflang="item.bcp47"
              :aria-current="item.code === locale ? 'true' : undefined"
              :class="[
                'lang-option',
                variant === 'mobile' ? 'mobile-lang-option' : '',
                { 'is-active': item.code === locale },
              ]"
              @click="handleSelect(item.code)"
            >
              <span class="lang-option-name">{{ item.nativeName }}</span>
              <svg
                v-if="item.code === locale"
                class="lang-check"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.25"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </router-link>
          </li>
        </ul>
      </nav>
    </transition>
  </div>
</template>

<style scoped>
.lang-menu-dropdown {
  position: relative;
}

.lang-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 32px;
  padding: 4px 10px;
  font-family: var(--font-sans);
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--text-secondary);
  background-color: var(--bg-acrylic-strong);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
  white-space: nowrap;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    transform 80ms var(--ease-out);
}

.lang-trigger:hover {
  color: var(--text-primary);
  background-color: var(--bg-surface-elevated);
  border-color: var(--border-hover);
}

.lang-trigger:active {
  transform: scale(0.97);
}

.lang-trigger-main {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.lang-icon {
  color: var(--text-muted);
  flex-shrink: 0;
}

.lang-current {
  overflow: hidden;
  text-overflow: ellipsis;
}

.lang-chevron {
  color: var(--text-muted);
  flex-shrink: 0;
  transition: transform 140ms var(--ease-out);
}

.lang-chevron.is-open {
  transform: rotate(180deg);
}

.lang-popover {
  position: absolute;
  top: calc(100% + var(--space-1));
  right: 0;
  min-width: 204px;
  max-height: min(360px, 70vh);
  overflow-y: auto;
  padding: var(--space-1);
  background-color: var(--bg-acrylic-strong);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  backdrop-filter: blur(20px) saturate(150%);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-flyout);
  transform-origin: top right;
  z-index: 1100;
}

.lang-list,
.mobile-lang-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.lang-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lang-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  /* 各言語名に付けた lang の :lang(...) フォントを効かせるため、継承ではなくここで指定する */
  font-family: var(--font-sans);
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.lang-option:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.lang-option:active {
  background-color: var(--fill-pressed);
}

.lang-option.is-active {
  color: var(--accent-text);
  background-color: var(--accent-subtle);
  font-weight: 600;
}

.lang-option-name {
  min-width: 0;
}

.lang-check {
  color: var(--accent-text);
  flex-shrink: 0;
}

/* Mobile variant inside navigation drawer */
.lang-menu-mobile {
  margin-top: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--border-subtle);
}

.mobile-lang-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  width: 100%;
  min-height: 44px;
  padding: 0 var(--space-3);
  font-family: var(--font-sans);
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.mobile-lang-trigger:hover {
  color: var(--text-primary);
  background-color: var(--fill-hover);
}

.mobile-lang-heading {
  color: var(--text-muted);
  font-weight: 600;
}

.mobile-lang-trigger .lang-current {
  color: var(--text-primary);
  font-weight: 600;
}

.mobile-lang-panel {
  margin-top: var(--space-2);
  padding: var(--space-1);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.mobile-lang-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(144px, 1fr));
  gap: var(--space-1);
}

.mobile-lang-option {
  min-height: 44px;
  padding: var(--space-2) var(--space-3);
  border: 1px solid transparent;
}

.mobile-lang-option.is-active {
  border-color: var(--accent-border);
}

.lang-pop-enter-active,
.lang-pop-leave-active {
  transition:
    opacity 140ms var(--ease-out),
    transform 140ms var(--ease-out);
}

.lang-pop-enter-from,
.lang-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}

.lang-expand-enter-active,
.lang-expand-leave-active {
  transition: opacity 140ms var(--ease-out);
}

.lang-expand-enter-from,
.lang-expand-leave-to {
  opacity: 0;
}
</style>
