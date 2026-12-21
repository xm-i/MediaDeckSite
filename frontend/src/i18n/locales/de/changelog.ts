import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'Versionsverlauf',
  lead: 'Neuerungen und Änderungen in den einzelnen Versionen von MediaDeck.',
  released: (date) => `Veröffentlicht am ${date}`,
  onGitHub: 'Auf GitHub ansehen',
  untranslatedEnOnly: 'Die Versionshinweise für diese Version sind nur auf Englisch verfügbar.',
  untranslatedJaOnly: 'Die Versionshinweise für diese Version sind nur auf Japanisch verfügbar.',
}

export default changelog
