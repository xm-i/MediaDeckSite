import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: 'フィードバックを送る',
  lead: '不具合の報告、機能のご要望、導入前のご質問などをお送りください。アプリが起動しない場合や別端末からでも送信できます。',
  appTipTitle: 'アプリが起動している場合',
  appTipBody:
    'MediaDeck 本体の「Menu」→「ヘルプ」→「フィードバックを送信」から送ると、OS・アプリバージョン・ライブラリ統計（件数などの数値のみ）・ログを簡単に添付できます。',
  categoryLabel: '種別',
  required: '必須',
  optional: '任意',
  categories: [
    { value: 'BugReport', label: 'バグ報告', hint: '不具合やクラッシュの報告' },
    { value: 'FeatureRequest', label: '機能要望', hint: '新機能や改善のアイデア' },
    { value: 'Other', label: '質問・その他', hint: '使い方や導入前のご相談' },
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
  screenshotInvalidType:
    '対応していない画像形式です。PNG / JPEG / GIF / WebP / BMP を選択してください。',
  screenshotTooLarge: '画像サイズが 10 MB を超えています。別の画像を選択してください。',
  screenshotReadError: '画像の読み込みに失敗しました。',
  turnstileLabel: 'スパム防止の確認',
  turnstileLoadFailed:
    '確認ウィジェットの読み込みに失敗しました。広告ブロッカー等をご確認のうえ再読み込みしてください。',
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
  privacyLink: 'プライバシーポリシー',
}

export default feedback
