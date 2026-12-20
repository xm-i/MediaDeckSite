<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useLocale } from '@/i18n'

type FeedbackCategory = 'BugReport' | 'FeatureRequest' | 'Other'

interface TurnstileRenderOptions {
  sitekey: string
  theme?: 'light' | 'dark' | 'auto'
  callback?: (token: string) => void
  'expired-callback'?: () => void
  'error-callback'?: () => void
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string
  reset: (widgetId?: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

interface FeedbackConfigResponse {
  turnstileEnabled?: boolean
  turnstileSiteKey?: string | null
}

const MAX_TITLE_LENGTH = 500
const MAX_DESCRIPTION_LENGTH = 50000
const MAX_ENVIRONMENT_LENGTH = 10000
const MAX_CONTACT_LENGTH = 500
const MAX_SCREENSHOT_BYTES = 10 * 1024 * 1024
const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script'
const TURNSTILE_SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'image/bmp',
])
const ALLOWED_IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp|bmp)$/i

const { locale } = useLocale()

const category = ref<FeedbackCategory>('BugReport')
const title = ref('')
const description = ref('')
const environmentInfo = ref('')
const contact = ref('')
const honeypot = ref('')
const formOpenedAt = ref<number>(Date.now())

const screenshotFileName = ref('')
const screenshotSizeBytes = ref(0)
const screenshotPreviewUrl = ref('')
const screenshotBase64 = ref<string | null>(null)
const screenshotError = ref('')
const isDraggingFile = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)

const turnstileEnabled = ref(false)
const turnstileSiteKey = ref<string | null>(null)
const turnstileToken = ref('')
const turnstileError = ref('')
const turnstileContainerRef = ref<HTMLElement | null>(null)
let turnstileWidgetId: string | null = null
let isUnmounted = false

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const submitError = ref('')

const t = computed(() =>
  locale.value === 'ja'
    ? {
        pageTitle: 'フィードバック | MediaDeck',
        defaultPageTitle: 'MediaDeck | 高機能メディア管理アプリケーション',
        heading: 'フィードバックを送る',
        lead: '不具合の報告、機能のご要望、導入前のご質問などをお送りください。アプリが起動しない場合や別端末からでも送信できます。',
        appTipTitle: 'アプリが起動している場合',
        appTipBody:
          'MediaDeck 本体の「ヘルプ」→「フィードバック」から送ると、OS・アプリバージョン・ライブラリ統計（件数などの数値のみ）・ログを簡単に添付できます。',
        categoryLabel: '種別',
        required: '必須',
        optional: '任意',
        categories: [
          {
            value: 'BugReport' as FeedbackCategory,
            label: 'バグ報告',
            hint: '不具合やクラッシュの報告',
          },
          {
            value: 'FeatureRequest' as FeedbackCategory,
            label: '機能要望',
            hint: '新機能や改善のアイデア',
          },
          {
            value: 'Other' as FeedbackCategory,
            label: '質問・その他',
            hint: '使い方や導入前のご相談',
          },
        ],
        titleLabel: '件名',
        titlePlaceholder: '例: 動画再生時にアプリが終了する',
        descriptionLabel: '詳細',
        descriptionPlaceholder:
          '発生した状況や再現手順、ご要望の詳細、ご質問の内容などをご記入ください。',
        environmentLabel: 'ご利用環境',
        environmentPlaceholder: '例: Windows 11 24H2 / MediaDeck v1.x.x',
        contactLabel: '連絡先',
        contactPlaceholder: '例: メールアドレス、GitHub や X のアカウントなど',
        screenshotLabel: 'スクリーンショット',
        screenshotHint: 'PNG / JPEG / GIF / WebP / BMP（最大 10 MB）',
        dropPrompt: 'クリックして画像を選択、またはここにドロップ',
        removeScreenshot: '画像を削除',
        screenshotInvalidType: '対応していない画像形式です。PNG / JPEG / GIF / WebP / BMP を選択してください。',
        screenshotTooLarge: '画像サイズが 10 MB を超えています。別の画像を選択してください。',
        screenshotReadError: '画像の読み込みに失敗しました。',
        turnstileLabel: 'スパム防止の確認',
        turnstileLoadFailed: '確認ウィジェットの読み込みに失敗しました。広告ブロッカー等をご確認のうえ再読み込みしてください。',
        turnstileExpired: '確認の有効期限が切れました。もう一度チェックしてください。',
        submit: 'フィードバックを送信',
        submitting: '送信中...',
        validationRequired: '件名と詳細を入力してください。',
        validationTurnstile: 'スパム防止の確認を完了してください。',
        errorRateLimit: '送信回数の上限に達しました。1 分ほど待ってからもう一度お試しください。',
        errorTooLarge: '送信データが大きすぎます。スクリーンショットのサイズを減らしてお試しください。',
        errorBadRequest: '入力内容を確認してください。',
        errorGeneric: '送信に失敗しました。しばらくしてからもう一度お試しください。',
        errorNetwork: 'ネットワークエラーが発生しました。接続をご確認のうえ再度お試しください。',
        successTitle: 'フィードバックを受け付けました',
        successBody: 'ご報告・ご意見ありがとうございます。今後の開発・改善の参考にさせていただきます。',
        sendAnother: '別のフィードバックを送る',
        backHome: 'トップページへ戻る',
        privacyNote: '送信された内容は開発者へ通知され、製品改善の目的でのみ利用されます。',
      }
    : {
        pageTitle: 'Feedback | MediaDeck',
        defaultPageTitle: 'MediaDeck | Advanced Media Management Application for Windows',
        heading: 'Send Feedback',
        lead: 'Report bugs, request features, or ask questions before getting started—even if MediaDeck cannot launch or from another device.',
        appTipTitle: 'If MediaDeck is running',
        appTipBody:
          'Sending from Help → Feedback inside the app lets you easily attach your OS/app version, numeric-only library statistics, and recent logs.',
        categoryLabel: 'Category',
        required: 'Required',
        optional: 'Optional',
        categories: [
          {
            value: 'BugReport' as FeedbackCategory,
            label: 'Bug Report',
            hint: 'Issues, errors, or crashes',
          },
          {
            value: 'FeatureRequest' as FeedbackCategory,
            label: 'Feature Request',
            hint: 'New features or improvements',
          },
          {
            value: 'Other' as FeedbackCategory,
            label: 'Question / Other',
            hint: 'Usage help or general inquiries',
          },
        ],
        titleLabel: 'Subject',
        titlePlaceholder: 'e.g., App closes when playing a video',
        descriptionLabel: 'Details',
        descriptionPlaceholder:
          'Describe what happened, steps to reproduce, feature details, or your question.',
        environmentLabel: 'Environment',
        environmentPlaceholder: 'e.g., Windows 11 24H2 / MediaDeck v1.x.x',
        contactLabel: 'Contact',
        contactPlaceholder: 'e.g., Email address, GitHub, or X handle',
        screenshotLabel: 'Screenshot',
        screenshotHint: 'PNG / JPEG / GIF / WebP / BMP (up to 10 MB)',
        dropPrompt: 'Click to select an image, or drop it here',
        removeScreenshot: 'Remove image',
        screenshotInvalidType: 'Unsupported image format. Please select PNG, JPEG, GIF, WebP, or BMP.',
        screenshotTooLarge: 'The image exceeds the 10 MB limit. Please choose a smaller file.',
        screenshotReadError: 'Failed to read the selected image.',
        turnstileLabel: 'Human verification',
        turnstileLoadFailed: 'Failed to load the verification widget. Check your blocker settings and reload the page.',
        turnstileExpired: 'Verification expired. Please complete it again.',
        submit: 'Send Feedback',
        submitting: 'Sending...',
        validationRequired: 'Please enter both a subject and details.',
        validationTurnstile: 'Please complete the human verification check.',
        errorRateLimit: 'Too many requests. Please wait about a minute and try again.',
        errorTooLarge: 'Payload is too large. Please try a smaller screenshot.',
        errorBadRequest: 'Please review your input and try again.',
        errorGeneric: 'Failed to send feedback. Please try again later.',
        errorNetwork: 'A network error occurred. Please check your connection and try again.',
        successTitle: 'Feedback received',
        successBody: 'Thank you for sharing your report or suggestion. It will help us improve MediaDeck.',
        sendAnother: 'Send another feedback',
        backHome: 'Back to home',
        privacyNote: 'Your submission is sent to the developer and used only to improve MediaDeck.',
      }
)

const canSubmit = computed(() => {
  if (isSubmitting.value) {
    return false
  }
  if (!title.value.trim() || !description.value.trim()) {
    return false
  }
  if (turnstileEnabled.value && !turnstileToken.value) {
    return false
  }
  return true
})

const formattedScreenshotSize = computed(() => {
  const bytes = screenshotSizeBytes.value
  if (bytes < 1024) {
    return `${bytes} B`
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
})

watch(
  locale,
  () => {
    document.title = t.value.pageTitle
  },
  { immediate: true, flush: 'post' }
)

const clearScreenshot = () => {
  screenshotFileName.value = ''
  screenshotSizeBytes.value = 0
  screenshotPreviewUrl.value = ''
  screenshotBase64.value = null
  screenshotError.value = ''
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

const processImageFile = (file: File) => {
  screenshotError.value = ''
  const isAllowedType =
    ALLOWED_IMAGE_MIME_TYPES.has(file.type) ||
    (!file.type && ALLOWED_IMAGE_EXTENSIONS.test(file.name))

  if (!isAllowedType) {
    screenshotError.value = t.value.screenshotInvalidType
    return
  }

  if (file.size > MAX_SCREENSHOT_BYTES) {
    screenshotError.value = t.value.screenshotTooLarge
    return
  }

  const reader = new FileReader()
  reader.onload = () => {
    if (isUnmounted) {
      return
    }
    const result = typeof reader.result === 'string' ? reader.result : ''
    const commaIndex = result.indexOf(',')
    const base64Part = commaIndex >= 0 ? result.slice(commaIndex + 1) : ''
    if (!base64Part) {
      screenshotError.value = t.value.screenshotReadError
      return
    }

    screenshotFileName.value = file.name
    screenshotSizeBytes.value = file.size
    screenshotPreviewUrl.value = result
    screenshotBase64.value = base64Part
  }
  reader.onerror = () => {
    if (!isUnmounted) {
      screenshotError.value = t.value.screenshotReadError
    }
  }
  reader.readAsDataURL(file)
}

const handleFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    processImageFile(file)
  }
}

const handleDrop = (event: DragEvent) => {
  isDraggingFile.value = false
  if (isSubmitting.value) {
    return
  }
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    processImageFile(file)
  }
}

const openFilePicker = () => {
  if (!isSubmitting.value) {
    fileInputRef.value?.click()
  }
}

const loadTurnstileScript = (): Promise<void> => {
  if (window.turnstile) {
    return Promise.resolve()
  }

  return new Promise((resolve, reject) => {
    const existing = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('Turnstile script failed')), {
        once: true,
      })
      return
    }

    const script = document.createElement('script')
    script.id = TURNSTILE_SCRIPT_ID
    script.src = TURNSTILE_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.addEventListener('load', () => resolve(), { once: true })
    script.addEventListener('error', () => reject(new Error('Turnstile script failed')), {
      once: true,
    })
    document.head.appendChild(script)
  })
}

const renderTurnstileWidget = async () => {
  if (!turnstileEnabled.value || !turnstileSiteKey.value || isSubmitted.value) {
    return
  }

  await nextTick()
  if (isUnmounted || !turnstileContainerRef.value) {
    return
  }

  try {
    await loadTurnstileScript()
    if (isUnmounted || !window.turnstile || !turnstileContainerRef.value) {
      return
    }

    if (turnstileWidgetId !== null) {
      window.turnstile.remove(turnstileWidgetId)
      turnstileWidgetId = null
    }

    turnstileToken.value = ''
    turnstileError.value = ''
    turnstileWidgetId = window.turnstile.render(turnstileContainerRef.value, {
      sitekey: turnstileSiteKey.value,
      theme: 'dark',
      callback: (token: string) => {
        turnstileToken.value = token
        turnstileError.value = ''
      },
      'expired-callback': () => {
        turnstileToken.value = ''
        turnstileError.value = t.value.turnstileExpired
      },
      'error-callback': () => {
        turnstileToken.value = ''
        turnstileError.value = t.value.turnstileLoadFailed
      },
    })
  } catch {
    if (!isUnmounted) {
      turnstileError.value = t.value.turnstileLoadFailed
    }
  }
}

const resetTurnstileWidget = () => {
  turnstileToken.value = ''
  if (window.turnstile && turnstileWidgetId !== null) {
    window.turnstile.reset(turnstileWidgetId)
  }
}

const fetchFeedbackConfig = async () => {
  try {
    const response = await fetch('/api/feedback/config', {
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) {
      return
    }

    const data = (await response.json()) as FeedbackConfigResponse
    if (isUnmounted) {
      return
    }

    if (data.turnstileEnabled && typeof data.turnstileSiteKey === 'string' && data.turnstileSiteKey.trim()) {
      turnstileEnabled.value = true
      turnstileSiteKey.value = data.turnstileSiteKey.trim()
      await renderTurnstileWidget()
    }
  } catch {
    // 設定取得に失敗した場合は Turnstile なしでフォームを利用可能にする
  }
}

const resetForm = async () => {
  category.value = 'BugReport'
  title.value = ''
  description.value = ''
  environmentInfo.value = ''
  contact.value = ''
  honeypot.value = ''
  formOpenedAt.value = Date.now()
  submitError.value = ''
  turnstileError.value = ''
  clearScreenshot()
  isSubmitted.value = false

  if (turnstileEnabled.value) {
    await renderTurnstileWidget()
  }
}

const resolveSubmitErrorMessage = (status: number, serverError?: string): string => {
  if (status === 429) {
    return t.value.errorRateLimit
  }
  if (status === 413) {
    return t.value.errorTooLarge
  }
  if (status === 400) {
    if (serverError && /verification/i.test(serverError)) {
      return t.value.validationTurnstile
    }
    return t.value.errorBadRequest
  }
  return t.value.errorGeneric
}

const handleSubmit = async () => {
  submitError.value = ''

  const trimmedTitle = title.value.trim()
  const trimmedDescription = description.value.trim()
  if (!trimmedTitle || !trimmedDescription) {
    submitError.value = t.value.validationRequired
    return
  }

  if (turnstileEnabled.value && !turnstileToken.value) {
    submitError.value = t.value.validationTurnstile
    return
  }

  isSubmitting.value = true
  try {
    const trimmedEnvironment = environmentInfo.value.trim()
    const trimmedContact = contact.value.trim()

    const payload = {
      source: 'web',
      category: category.value,
      title: trimmedTitle,
      description: trimmedDescription,
      contact: trimmedContact || null,
      environmentInfo: trimmedEnvironment || null,
      screenshotBase64: screenshotBase64.value,
      submittedAt: new Date().toISOString(),
      website: honeypot.value,
      formOpenedAt: formOpenedAt.value,
      turnstileToken: turnstileEnabled.value ? turnstileToken.value : null,
    }

    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      if (turnstileWidgetId !== null && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId)
        turnstileWidgetId = null
      }
      turnstileToken.value = ''
      isSubmitted.value = true
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    let serverError: string | undefined
    try {
      const errorBody = (await response.json()) as { error?: unknown }
      if (typeof errorBody.error === 'string') {
        serverError = errorBody.error
      }
    } catch {
      // JSON でないエラー応答は無視
    }

    submitError.value = resolveSubmitErrorMessage(response.status, serverError)
    if (turnstileEnabled.value) {
      resetTurnstileWidget()
    }
  } catch {
    submitError.value = t.value.errorNetwork
    if (turnstileEnabled.value) {
      resetTurnstileWidget()
    }
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  void fetchFeedbackConfig()
})

onUnmounted(() => {
  isUnmounted = true
  if (turnstileWidgetId !== null && window.turnstile) {
    window.turnstile.remove(turnstileWidgetId)
    turnstileWidgetId = null
  }
  document.title = t.value.defaultPageTitle
})
</script>

<template>
  <main class="feedback-page">
    <div class="container feedback-container">
      <header class="feedback-header">
        <h1 class="feedback-title">{{ t.heading }}</h1>
        <p class="feedback-lead">{{ t.lead }}</p>

        <div class="app-tip" role="note">
          <svg
            class="app-tip-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" x2="12" y1="16" y2="12" />
            <line x1="12" x2="12.01" y1="8" y2="8" />
          </svg>
          <div class="app-tip-content">
            <span class="app-tip-title">{{ t.appTipTitle }}</span>
            <p class="app-tip-body">{{ t.appTipBody }}</p>
          </div>
        </div>
      </header>

      <section v-if="isSubmitted" class="feedback-card success-card" aria-live="polite">
        <div class="success-icon-wrap" aria-hidden="true">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h2 class="success-title">{{ t.successTitle }}</h2>
        <p class="success-body">{{ t.successBody }}</p>
        <div class="success-actions">
          <button type="button" class="btn btn-primary btn-md" @click="resetForm">
            {{ t.sendAnother }}
          </button>
          <router-link to="/" class="btn btn-secondary btn-md">
            {{ t.backHome }}
          </router-link>
        </div>
      </section>

      <form
        v-else
        class="feedback-card feedback-form"
        novalidate
        @submit.prevent="handleSubmit"
      >
        <div v-if="submitError" class="alert alert-error" role="alert">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" x2="12" y1="8" y2="12" />
            <line x1="12" x2="12.01" y1="16" y2="16" />
          </svg>
          <span>{{ submitError }}</span>
        </div>

        <fieldset class="form-group category-fieldset" :disabled="isSubmitting">
          <legend class="form-label">
            <span>{{ t.categoryLabel }}</span>
            <span class="label-badge label-required">{{ t.required }}</span>
          </legend>
          <div class="category-grid">
            <label
              v-for="item in t.categories"
              :key="item.value"
              :class="['category-card', { 'is-selected': category === item.value }]"
            >
              <input
                v-model="category"
                type="radio"
                name="category"
                :value="item.value"
                class="category-radio"
              />
              <span class="category-icon" aria-hidden="true">
                <svg
                  v-if="item.value === 'BugReport'"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m8 2 1.88 1.88" />
                  <path d="M14.12 3.88 16 2" />
                  <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
                  <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
                  <path d="M12 20v-9" />
                  <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
                  <path d="M6 13H2" />
                  <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
                  <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
                  <path d="M22 13h-4" />
                  <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
                </svg>
                <svg
                  v-else-if="item.value === 'FeatureRequest'"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                </svg>
                <svg
                  v-else
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <span class="category-copy">
                <span class="category-name">{{ item.label }}</span>
                <span class="category-hint">{{ item.hint }}</span>
              </span>
            </label>
          </div>
        </fieldset>

        <div class="form-group">
          <div class="label-row">
            <label for="feedback-title" class="form-label">
              <span>{{ t.titleLabel }}</span>
              <span class="label-badge label-required">{{ t.required }}</span>
            </label>
            <span class="char-count mono">
              {{ title.length }} / {{ MAX_TITLE_LENGTH }}
            </span>
          </div>
          <input
            id="feedback-title"
            v-model="title"
            type="text"
            class="form-control"
            :maxlength="MAX_TITLE_LENGTH"
            :placeholder="t.titlePlaceholder"
            :disabled="isSubmitting"
            required
          />
        </div>

        <div class="form-group">
          <div class="label-row">
            <label for="feedback-description" class="form-label">
              <span>{{ t.descriptionLabel }}</span>
              <span class="label-badge label-required">{{ t.required }}</span>
            </label>
            <span class="char-count mono">
              {{ description.length }} / {{ MAX_DESCRIPTION_LENGTH }}
            </span>
          </div>
          <textarea
            id="feedback-description"
            v-model="description"
            rows="7"
            class="form-control form-textarea"
            :maxlength="MAX_DESCRIPTION_LENGTH"
            :placeholder="t.descriptionPlaceholder"
            :disabled="isSubmitting"
            required
          ></textarea>
        </div>

        <div class="form-group">
          <div class="label-row">
            <label for="feedback-environment" class="form-label">
              <span>{{ t.environmentLabel }}</span>
              <span class="label-badge label-optional">{{ t.optional }}</span>
            </label>
          </div>
          <textarea
            id="feedback-environment"
            v-model="environmentInfo"
            rows="2"
            class="form-control form-textarea-sm"
            :maxlength="MAX_ENVIRONMENT_LENGTH"
            :placeholder="t.environmentPlaceholder"
            :disabled="isSubmitting"
          ></textarea>
        </div>

        <div class="form-group">
          <div class="label-row">
            <label for="feedback-contact" class="form-label">
              <span>{{ t.contactLabel }}</span>
              <span class="label-badge label-optional">{{ t.optional }}</span>
            </label>
          </div>
          <input
            id="feedback-contact"
            v-model="contact"
            type="text"
            class="form-control"
            :maxlength="MAX_CONTACT_LENGTH"
            :placeholder="t.contactPlaceholder"
            :disabled="isSubmitting"
          />
        </div>

        <div class="form-group">
          <div class="label-row">
            <span class="form-label">
              <span>{{ t.screenshotLabel }}</span>
              <span class="label-badge label-optional">{{ t.optional }}</span>
            </span>
            <span class="field-hint">{{ t.screenshotHint }}</span>
          </div>

          <input
            ref="fileInputRef"
            type="file"
            class="sr-only"
            accept="image/png,image/jpeg,image/gif,image/webp,image/bmp"
            :disabled="isSubmitting"
            @change="handleFileChange"
          />

          <div
            v-if="!screenshotPreviewUrl"
            :class="['dropzone', { 'is-dragging': isDraggingFile, 'is-disabled': isSubmitting }]"
            role="button"
            tabindex="0"
            @click="openFilePicker"
            @keydown.enter.prevent="openFilePicker"
            @keydown.space.prevent="openFilePicker"
            @dragover.prevent="isDraggingFile = true"
            @dragleave.prevent="isDraggingFile = false"
            @drop.prevent="handleDrop"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            <span>{{ t.dropPrompt }}</span>
          </div>

          <div v-else class="screenshot-preview">
            <img
              :src="screenshotPreviewUrl"
              :alt="screenshotFileName"
              class="preview-thumb"
            />
            <div class="preview-meta">
              <span class="preview-name">{{ screenshotFileName }}</span>
              <span class="preview-size mono">{{ formattedScreenshotSize }}</span>
            </div>
            <button
              type="button"
              class="btn btn-secondary btn-sm preview-remove"
              :disabled="isSubmitting"
              @click="clearScreenshot"
            >
              <svg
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
                <line x1="18" x2="6" y1="6" y2="18" />
                <line x1="6" x2="18" y1="6" y2="18" />
              </svg>
              <span>{{ t.removeScreenshot }}</span>
            </button>
          </div>

          <p v-if="screenshotError" class="inline-error" role="alert">
            {{ screenshotError }}
          </p>
        </div>

        <!-- ハニーポット（人間は入力しない） -->
        <div class="hp-field" aria-hidden="true">
          <label for="feedback-website">Website</label>
          <input
            id="feedback-website"
            v-model="honeypot"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          />
        </div>

        <div v-if="turnstileEnabled" class="form-group">
          <span class="form-label">{{ t.turnstileLabel }}</span>
          <div ref="turnstileContainerRef" class="turnstile-wrap"></div>
          <p v-if="turnstileError" class="inline-error" role="alert">
            {{ turnstileError }}
          </p>
        </div>

        <div class="form-footer">
          <p class="privacy-note">{{ t.privacyNote }}</p>
          <button
            type="submit"
            class="btn btn-primary btn-lg submit-btn"
            :disabled="!canSubmit"
          >
            <svg
              v-if="isSubmitting"
              class="spinner"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            <svg
              v-else
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
            <span>{{ isSubmitting ? t.submitting : t.submit }}</span>
          </button>
        </div>
      </form>
    </div>
  </main>
</template>

<style scoped>
.feedback-page {
  padding-top: 108px;
  padding-bottom: 80px;
}

.feedback-container {
  max-width: 768px;
}

.feedback-header {
  margin-bottom: 32px;
}

.feedback-title {
  font-size: clamp(1.75rem, 3.2vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  margin-bottom: 12px;
}

.feedback-lead {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.65;
  max-width: 65ch;
  margin-bottom: 20px;
}

.app-tip {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 16px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}

.app-tip-icon {
  color: var(--accent-primary);
  margin-top: 2px;
  flex-shrink: 0;
}

.app-tip-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.app-tip-title {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.app-tip-body {
  font-size: 0.8125rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

.feedback-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 32px;
}

.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  line-height: 1.5;
}

.alert svg {
  margin-top: 2px;
  flex-shrink: 0;
}

.alert-error {
  color: #fecaca;
  background-color: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.35);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-fieldset {
  border: none;
  padding: 0;
  margin: 0;
  min-width: 0;
}

.category-fieldset legend {
  margin-bottom: 8px;
}

.label-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.form-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.label-badge {
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1;
  padding: 3px 6px;
  border-radius: var(--radius-xs);
}

.label-required {
  color: var(--accent-primary);
  background-color: var(--accent-subtle);
  border: 1px solid var(--accent-border);
}

.label-optional {
  color: var(--text-muted);
  background-color: var(--bg-surface-elevated);
  border: 1px solid var(--border-subtle);
}

.char-count,
.field-hint {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.category-card {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px;
  min-height: 64px;
  background-color: var(--bg-surface-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    background-color 140ms cubic-bezier(0.23, 1, 0.32, 1),
    border-color 140ms cubic-bezier(0.23, 1, 0.32, 1),
    transform 80ms cubic-bezier(0.23, 1, 0.32, 1);
}

.category-card:hover {
  border-color: var(--border-hover);
  background-color: #1c2029;
}

.category-card:active {
  transform: scale(0.985);
}

.category-card:has(.category-radio:focus-visible) {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

.category-card.is-selected {
  background-color: var(--accent-subtle);
  border-color: var(--accent-border);
}

.category-radio {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.category-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 1px;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.category-card.is-selected .category-icon {
  color: var(--accent-primary);
}

.category-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.category-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.category-hint {
  font-size: 0.75rem;
  line-height: 1.4;
  color: var(--text-secondary);
}

.form-control {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--text-primary);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  transition:
    border-color 140ms cubic-bezier(0.23, 1, 0.32, 1),
    background-color 140ms cubic-bezier(0.23, 1, 0.32, 1);
}

.form-control::placeholder {
  color: var(--text-muted);
}

.form-control:hover:not(:disabled) {
  border-color: var(--border-hover);
}

.form-control:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 0;
  border-color: var(--accent-primary);
}

.form-control:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.form-textarea {
  min-height: 168px;
  resize: vertical;
}

.form-textarea-sm {
  min-height: 68px;
  resize: vertical;
}

.dropzone {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 76px;
  padding: 16px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  background-color: var(--bg-canvas);
  border: 1px dashed var(--border-hover);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    border-color 140ms cubic-bezier(0.23, 1, 0.32, 1),
    background-color 140ms cubic-bezier(0.23, 1, 0.32, 1),
    color 140ms cubic-bezier(0.23, 1, 0.32, 1);
}

.dropzone:hover:not(.is-disabled),
.dropzone.is-dragging {
  border-color: var(--accent-primary);
  background-color: var(--accent-subtle);
  color: var(--text-primary);
}

.dropzone:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

.dropzone.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.screenshot-preview {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
}

.preview-thumb {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border-subtle);
  flex-shrink: 0;
}

.preview-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
}

.preview-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-size {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.preview-remove {
  flex-shrink: 0;
}

.inline-error {
  font-size: 0.8125rem;
  color: #fca5a5;
}

.turnstile-wrap {
  min-height: 65px;
}

.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 8px;
  border-top: 1px solid var(--border-subtle);
}

.privacy-note {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--text-muted);
  max-width: 44ch;
}

.submit-btn {
  flex-shrink: 0;
}

.spinner {
  animation: spin 900ms linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.success-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 48px 32px;
  gap: 16px;
}

.success-icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-primary);
  background-color: var(--accent-subtle);
  border: 1px solid var(--accent-border);
}

.success-title {
  font-size: 1.375rem;
  font-weight: 700;
}

.success-body {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 52ch;
}

.success-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 8px;
}

@media (max-width: 768px) {
  .feedback-page {
    padding-top: 88px;
    padding-bottom: 56px;
  }

  .feedback-card {
    padding: 20px;
  }

  .category-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .category-card {
    min-height: 52px;
    align-items: center;
  }

  .screenshot-preview {
    flex-wrap: wrap;
  }

  .preview-remove {
    width: 100%;
    min-height: 44px;
  }

  .form-footer {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .privacy-note {
    max-width: none;
    text-align: center;
  }

  .submit-btn {
    width: 100%;
  }

  .success-actions {
    width: 100%;
    flex-direction: column;
  }

  .success-actions .btn {
    width: 100%;
  }
}
</style>
