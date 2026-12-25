import type { FeedbackMessages } from '../../types'

const feedback: FeedbackMessages = {
  heading: '피드백 보내기',
  lead: '버그 신고, 기능 요청, 도입 전 질문 등을 보내 주세요. 앱이 실행되지 않거나 다른 기기에서도 보낼 수 있습니다.',
  appTipTitle: '앱이 실행 중인 경우',
  appTipBody:
    "MediaDeck 앱의 'Menu' → '도움말' → '피드백 보내기'에서 보내면 OS, 앱 버전, 라이브러리 통계(개수 등의 수치만), 최근 로그를 간편하게 첨부할 수 있습니다.",
  categoryLabel: '종류',
  required: '필수',
  optional: '선택 사항',
  categories: [
    { value: 'BugReport', label: '버그 신고', hint: '오류 또는 충돌 보고' },
    { value: 'FeatureRequest', label: '기능 요청', hint: '새 기능 또는 개선 아이디어' },
    { value: 'Other', label: '질문/기타', hint: '사용법 또는 도입 전 문의' },
  ],
  titleLabel: '제목',
  titlePlaceholder: '예: 동영상을 재생할 때 앱이 종료됨',
  descriptionLabel: '세부 내용',
  descriptionPlaceholder: '발생 상황, 재현 단계, 요청 사항의 세부 내용, 질문 등을 입력하세요.',
  environmentLabel: '사용 환경',
  environmentPlaceholder: '예: Windows 11 24H2 / MediaDeck v1.x.x',
  contactLabel: '회신 연락처',
  contactPlaceholder: '예: 전자 메일 주소, GitHub/X 계정 등',
  screenshotLabel: '스크린샷',
  screenshotHint: 'PNG / JPEG / GIF / WebP / BMP(최대 10MB)',
  dropPrompt: '클릭하여 이미지를 선택하거나 여기에 놓으세요',
  removeScreenshot: '이미지 제거',
  screenshotInvalidType:
    '지원하지 않는 이미지 형식입니다. PNG / JPEG / GIF / WebP / BMP를 선택하세요.',
  screenshotTooLarge: '이미지 크기가 10MB를 초과합니다. 다른 이미지를 선택하세요.',
  screenshotReadError: '이미지를 불러오지 못했습니다.',
  turnstileLabel: '스팸 방지 확인',
  turnstileLoadFailed:
    '확인 위젯을 불러오지 못했습니다. 광고 차단기 등을 확인한 뒤 페이지를 새로 고침하세요.',
  turnstileExpired: '확인이 만료되었습니다. 다시 체크하세요.',
  submit: '피드백 보내기',
  submitting: '보내는 중...',
  validationRequired: '제목과 세부 내용을 입력하세요.',
  validationTurnstile: '스팸 방지 확인을 완료하세요.',
  errorRateLimit: '전송 횟수 제한에 도달했습니다. 1분 정도 기다린 후 다시 시도하세요.',
  errorTooLarge: '전송 데이터가 너무 큽니다. 스크린샷 크기를 줄인 뒤 다시 시도하세요.',
  errorBadRequest: '입력 내용을 확인하세요.',
  errorGeneric: '전송하지 못했습니다. 잠시 후 다시 시도하세요.',
  errorNetwork: '네트워크 오류가 발생했습니다. 연결 상태를 확인한 뒤 다시 시도하세요.',
  successTitle: '피드백을 접수했습니다',
  successBody: '소중한 의견을 보내 주셔서 감사합니다. 향후 개발 및 개선에 참고하겠습니다.',
  sendAnother: '다른 피드백 보내기',
  backHome: '홈으로 돌아가기',
  privacyNote: '전송된 내용은 개발자에게 전달되며 제품 개선 목적으로만 사용됩니다.',
  privacyLink: '개인정보 처리방침',
}

export default feedback
