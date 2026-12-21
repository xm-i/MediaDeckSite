import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'Send Feedback',
  lead: 'Report bugs, request features, or ask questions before getting started—even if MediaDeck cannot launch or from another device.',
  appTipTitle: 'If MediaDeck is running',
  appTipBody:
    'Sending from Menu → Help → Send feedback inside the app lets you easily attach your OS/app version, numeric-only library statistics, and recent logs.',
  categoryLabel: 'Category',
  required: 'Required',
  optional: 'Optional',
  categories: [
    { value: 'BugReport', label: 'Bug Report', hint: 'Issues, errors, or crashes' },
    { value: 'FeatureRequest', label: 'Feature Request', hint: 'New features or improvements' },
    { value: 'Other', label: 'Question / Other', hint: 'Usage help or general inquiries' },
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
  turnstileLoadFailed:
    'Failed to load the verification widget. Check your blocker settings and reload the page.',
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
  successBody:
    'Thank you for sharing your report or suggestion. It will help us improve MediaDeck.',
  sendAnother: 'Send another feedback',
  backHome: 'Back to home',
  privacyNote: 'Your submission is sent to the developer and used only to improve MediaDeck.',
  privacyLink: 'Privacy Policy',
}

export default feedback
