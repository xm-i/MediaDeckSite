import type { ChangelogMessages } from '../../types'

const changelog: ChangelogMessages = {
  title: 'Notas de versão',
  lead: 'O que foi adicionado e alterado em cada versão do MediaDeck.',
  released: (date) => `Publicada em ${date}`,
  onGitHub: 'Ver no GitHub',
  untranslatedEnOnly: 'As notas desta versão estão disponíveis apenas em inglês.',
  untranslatedJaOnly: 'As notas desta versão estão disponíveis apenas em japonês.',
}

export default changelog
