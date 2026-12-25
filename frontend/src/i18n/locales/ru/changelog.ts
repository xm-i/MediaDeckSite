import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'История изменений',
  lead: 'Что было добавлено и изменено в каждой версии MediaDeck.',
  released: (date) => `Опубликована ${date}`,
  onGitHub: 'Открыть на GitHub',
  untranslatedEnOnly: 'Заметки к этой версии доступны только на английском языке.',
  untranslatedJaOnly: 'Заметки к этой версии доступны только на японском языке.',
}

export default changelog
