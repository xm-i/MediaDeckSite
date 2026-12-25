import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'Changelog',
  lead: 'What was added and changed in each version of MediaDeck.',
  released: (date) => `Released ${date}`,
  onGitHub: 'View on GitHub',
  untranslatedEnOnly: 'The notes for this version are available in English only.',
  untranslatedJaOnly: 'The notes for this version are available in Japanese only.',
}

export default changelog
