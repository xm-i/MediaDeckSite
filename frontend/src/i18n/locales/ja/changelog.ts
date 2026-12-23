import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: '更新履歴',
  lead: 'MediaDeck の各バージョンで追加・変更された内容です。',
  released: (date) => `${date} 公開`,
  onGitHub: 'GitHub で見る',
  untranslatedEnOnly: 'このバージョンの更新内容は英語のみです。',
  untranslatedJaOnly: 'このバージョンの更新内容は日本語のみです。',
}

export default changelog
