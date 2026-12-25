import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: '更新記錄',
  lead: 'MediaDeck 各版本的新增功能與變更內容。',
  released: (date) => `${date} 發行`,
  onGitHub: '在 GitHub 上查看',
  untranslatedEnOnly: '此版本的更新內容僅提供英文。',
  untranslatedJaOnly: '此版本的更新內容僅提供日文。',
}

export default changelog
