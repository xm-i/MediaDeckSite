import type { DocGroup, DocSlug } from '@/docs/pages'

export type FeedbackCategory = 'BugReport' | 'FeatureRequest' | 'Other'

export interface DocMeta {
  title: string
  description: string
}

export interface PrivacyMeta {
  title: string
  description: string
  lead: string
  lastUpdated: string
}

export interface ContentMeta {
  docs: Record<DocSlug, DocMeta>
  privacy: PrivacyMeta
}

export interface CommonMessages {
  skipToContent: string
  mainNavLabel: string
  mobileNavLabel: string
  footerNavLabel: string
  features: string
  formats: string
  docs: string
  docsFooter: string
  feedback: string
  download: string
  releases: string
  xmiFooter: string
  toggleMenu: string
  languageLabel: string
  selectLanguageLabel: string
  footerDesc: string
  faq: string
  changelog: string
  privacy: string
  /** 同じ行に並べるリンクの区切り記号（ja は「・」、ほかは「·」） */
  separator: string
  /** `{license}` プレースホルダーに GNU GPL v3.0 のリンクを差し込む */
  licenseTemplate: string
  notFound: {
    title: string
    body: string
    home: string
    docs: string
    feedback: string
  }
  redirect: {
    title: string
    chooseLanguage: string
  }
  docsUi: {
    docsFallback: string
    breadcrumbRoot: string
    mobilePrefix: string
    sidebarTitle: string
    closeAriaLabel: string
    breadcrumbAriaLabel: string
    pagerAriaLabel: string
    prevLabel: string
    nextLabel: string
    docGroups: Record<DocGroup, string>
  }
  screenshotUi: {
    expandLabel: string
    closeLabel: string
  }
}

export interface HomeShowcaseMessages {
  title: string
  lead: string
  points: string[]
  docsLabel: string
  shotAlts: string[]
}

export interface HomeMessages {
  heroTitle: string
  heroLead: string
  heroMeta: string
  heroPreviewThemeLabel: string
  heroThemeLight: string
  heroThemeDark: string
  download: string
  readDocs: string
  heroShotAlt: string
  featuresTitle: string
  featuresLead: string
  showcases: Record<
    'search' | 'tags' | 'map' | 'views' | 'web-viewer' | 'tidy',
    HomeShowcaseMessages
  >
  featureTabs: Record<'search' | 'tags' | 'map' | 'views', string>
  moreTitle: string
  moreLead: string
  more: { title: string; body: string }[]
  appearanceTitle: string
  appearanceLead: string
  appearanceShotAlt: string
  mediaTitle: string
  mediaLead: string
  mediaHead: { kind: string; formats: string; note: string }
  media: { kind: string; formats: string; note: string }[]
  mediaNote: string
  specsTitle: string
  specsLead: string
  specs: { label: string; value: string }[]
  /** `{commons}` と `{credits}` にリンクを差し込む */
  creditTemplate: string
  creditLink: string
}

export interface DownloadMessages {
  title: string
  lead: string
  latest: (version: string, date: string) => string
  changelog: string
  storeTitle: string
  storeRecommended: string
  storeButton: string
  storePoints: string[]
  portableTitle: string
  portableX64: string
  portableArm64: string
  archHint: string
  portablePoints: string[]
  smartScreenTitle: string
  smartScreenBody: string
  smartScreenSteps: string[]
  requirementsTitle: string
  requirements: { label: string; value: string }[]
  sourceTitle: string
  sourceBody: string
  sourceLink: string
  olderLink: string
}

export interface FaqItemMessages {
  id: string
  q: string
  a: string[]
}

export interface FaqGroupMessages {
  title: string
  items: FaqItemMessages[]
}

export interface FaqMessages {
  title: string
  lead: string
  more: string
  downloadLink: string
  feedbackLink: string
  groups: FaqGroupMessages[]
}

export interface FeedbackCategoryMessages {
  value: FeedbackCategory
  label: string
  hint: string
}

export interface FeedbackMessages {
  heading: string
  lead: string
  appTipTitle: string
  appTipBody: string
  categoryLabel: string
  required: string
  optional: string
  categories: FeedbackCategoryMessages[]
  titleLabel: string
  titlePlaceholder: string
  descriptionLabel: string
  descriptionPlaceholder: string
  environmentLabel: string
  environmentPlaceholder: string
  contactLabel: string
  contactPlaceholder: string
  screenshotLabel: string
  screenshotHint: string
  dropPrompt: string
  removeScreenshot: string
  screenshotInvalidType: string
  screenshotTooLarge: string
  screenshotReadError: string
  turnstileLabel: string
  turnstileLoadFailed: string
  turnstileExpired: string
  submit: string
  submitting: string
  validationRequired: string
  validationTurnstile: string
  errorRateLimit: string
  errorTooLarge: string
  errorBadRequest: string
  errorGeneric: string
  errorNetwork: string
  successTitle: string
  successBody: string
  sendAnother: string
  backHome: string
  privacyNote: string
  privacyLink: string
}

export interface ChangelogMessages {
  title: string
  lead: string
  /** 公開日（その言語の書き方に整形済み）を含む「公開: 〜」の文 */
  released: (date: string) => string
  onGitHub: string
  untranslatedEnOnly: string
  untranslatedJaOnly: string
}

export interface PageSeoText {
  title: string
  description: string
}

export interface SeoMessages {
  pages: Record<'/' | '/download' | '/faq' | '/changelog' | '/feedback', PageSeoText>
  notFound: PageSeoText
  docsTitleSuffix: string
}

export interface SiteMessages {
  common: CommonMessages
  home: HomeMessages
  download: DownloadMessages
  faq: FaqMessages
  feedback: FeedbackMessages
  changelog: ChangelogMessages
  seo: SeoMessages
  contentMeta: ContentMeta
}
