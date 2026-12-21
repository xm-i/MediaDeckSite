import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: '更新日志',
  lead: 'MediaDeck 各版本的新增与变更内容。',
  released: (date) => `发布于 ${date}`,
  onGitHub: '在 GitHub 上查看',
  untranslatedEnOnly: '此版本的更新内容仅提供英文。',
  untranslatedJaOnly: '此版本的更新内容仅提供日文。',
}

export default changelog
