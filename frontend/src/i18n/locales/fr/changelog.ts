import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'Notes de publication',
  lead: 'Nouveautés et modifications apportées à chaque version de MediaDeck.',
  released: (date) => `Publiée le ${date}`,
  onGitHub: 'Voir sur GitHub',
  untranslatedEnOnly: 'Les notes de cette version sont disponibles en anglais uniquement.',
  untranslatedJaOnly: 'Les notes de cette version sont disponibles en japonais uniquement.',
}

export default changelog
