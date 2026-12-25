import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: '변경 로그',
  lead: 'MediaDeck 각 버전에서 추가되거나 변경된 내용입니다.',
  released: (date) => `${date} 공개`,
  onGitHub: 'GitHub에서 보기',
  untranslatedEnOnly: '이 버전의 릴리스 정보는 영어로만 제공됩니다.',
  untranslatedJaOnly: '이 버전의 릴리스 정보는 일본어로만 제공됩니다.',
}

export default changelog
