import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'Historial de cambios',
  lead: 'Novedades y cambios de cada versión de MediaDeck.',
  released: (date) => `Publicada el ${date}`,
  onGitHub: 'Ver en GitHub',
  untranslatedEnOnly: 'Las notas de esta versión solo están disponibles en inglés.',
  untranslatedJaOnly: 'Las notas de esta versión solo están disponibles en japonés.',
}

export default changelog
