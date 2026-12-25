import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'Note sulla versione',
  lead: 'Novità e modifiche introdotte in ogni versione di MediaDeck.',
  released: (date) => `Rilasciata il ${date}`,
  onGitHub: 'Vedi su GitHub',
  untranslatedEnOnly: 'Le note di questa versione sono disponibili solo in inglese.',
  untranslatedJaOnly: 'Le note di questa versione sono disponibili solo in giapponese.',
}

export default changelog
