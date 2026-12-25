import type { FaqMessages } from '../../types'

const faq: FaqMessages = {
  title: 'Perguntas frequentes',
  lead: 'Respostas para as dúvidas mais comuns antes e depois de começar a usar o MediaDeck.',
  more: 'Se a sua dúvida não estiver aqui, envie pela página de Feedback ou pelo GitHub Issues.',
  downloadLink: 'Baixar',
  feedbackLink: 'Feedback',
  groups: [
    {
      title: 'Instalação',
      items: [
        {
          id: 'free',
          q: 'É realmente gratuito? Há anúncios?',
          a: [
            'Sim, é gratuito, sem anúncios nem planos pagos. O código-fonte é publicado sob a GNU GPL v3.0.',
          ],
        },
        {
          id: 'store-or-zip',
          q: 'Qual é a diferença entre a versão da Microsoft Store e a portátil (zip)?',
          a: [
            'Os recursos são os mesmos. A versão da Store é instalada pela loja, enquanto a portátil não precisa de instalação: basta extrair o zip. Ambas atualizam pelo próprio aplicativo. Se estiver em dúvida, recomendamos a versão da Store.',
          ],
        },
        {
          id: 'smartscreen',
          q: 'A versão portátil mostra “O Windows protegeu o computador”',
          a: [
            'Como a versão portátil não tem assinatura de código, o SmartScreen pode exibir um aviso na primeira vez. Clique em “Mais informações” e depois em “Executar assim mesmo”. Se preferir evitar esse aviso, use a versão da Microsoft Store.',
          ],
        },
        {
          id: 'requirements',
          q: 'Quais são os requisitos do sistema?',
          a: ['Windows 10 versão 1809 ou posterior, ou Windows 11 (x64 ou ARM64).'],
        },
      ],
    },
    {
      title: 'Arquivos e biblioteca',
      items: [
        {
          id: 'files-stay',
          q: 'Meus arquivos são movidos, copiados ou enviados para algum lugar?',
          a: [
            'Não. O MediaDeck apenas lê os arquivos das pastas adicionadas. A biblioteca (banco de dados e miniaturas) também fica só no seu PC e nunca é enviada para fora.',
            'Os arquivos em si só são alterados quando você renomeia, move ou envia para a Lixeira dentro do aplicativo.',
          ],
        },
        {
          id: 'library-location',
          q: 'Onde a biblioteca fica salva?',
          a: [
            'Você pode abri-la em “Abrir pasta de dados”, dentro de “Configurações / Settings” > “Ambiente” > “Dados”. Na versão portátil, o padrão é %AppData%\\MediaDeck; na versão da Microsoft Store, é a pasta de dados da loja. Na versão portátil, use a opção --base ao iniciar para salvar configurações, banco de dados e miniaturas em outra pasta (por exemplo: MediaDeck.exe --base C:\\MediaDeckData).',
          ],
        },
        {
          id: 'backup',
          q: 'Como faço backup da biblioteca?',
          a: [
            'Se quiser fazer backup apenas do banco de dados (marcas, classificações, álbuns etc.), você pode criá-lo e restaurá-lo com o aplicativo aberto em Menu → Manutenção.',
            'Para fazer backup de tudo, incluindo configurações e miniaturas, feche o MediaDeck e copie toda a pasta da biblioteca. O aplicativo também cria backups automáticos antes que uma atualização mude a estrutura do banco de dados e antes de uma restauração.',
          ],
        },
        {
          id: 'delete',
          q: 'Qual é a diferença entre “Remover da biblioteca” e “Mover para a Lixeira”?',
          a: [
            '“Remover da biblioteca” (tecla Delete) remove apenas o registro da biblioteca e mantém o arquivo no disco. “Mover para a Lixeira” envia o arquivo para a Lixeira do Windows. Nos dois casos, as marcas, classificações e outras informações salvas no MediaDeck são perdidas.',
          ],
        },
        {
          id: 'moved-outside',
          q: 'O que acontece se eu mover ou renomear arquivos no Explorador de Arquivos?',
          a: [
            'O MediaDeck detecta a alteração e mostra um aviso na barra de título. Na janela de confirmação, você escolhe quais alterações aplicar à biblioteca. Quando você renomeia ou move arquivos dentro do aplicativo, a atualização é imediata e mantém marcas e classificações.',
          ],
        },
      ],
    },
    {
      title: 'Exibição e formatos compatíveis',
      items: [
        {
          id: 'archives',
          q: 'Arquivos 7z e RAR não aparecem',
          a: [
            '7z e RAR entram nas extensões incluídas por padrão apenas em novas instalações. Se você já usava uma versão anterior, adicione .7z e .rar em “Extensões incluídas” nas configurações.',
          ],
        },
        {
          id: 'unreadable',
          q: 'Alguns arquivos compactados ficam sem miniatura',
          a: [
            'Arquivos compactados que não podem ser lidos também são adicionados à biblioteca sem miniatura, com um aviso. Verifique se o arquivo não está corrompido. Depois de atualizar para uma versão com suporte aprimorado, execute “Regeneração de miniaturas em massa” marcando “Tentar novamente os arquivos com erro de leitura”.',
          ],
        },
        {
          id: 'language',
          q: 'Como altero o idioma de exibição?',
          a: [
            'Escolha o idioma em “Idioma de exibição / Display language” nas configurações e reinicie o aplicativo. Esse item também exibe o rótulo em inglês para ficar fácil de encontrar mesmo se o idioma atual não for legível para você.',
          ],
        },
        {
          id: 'phone',
          q: 'Posso ver minha biblioteca pelo celular?',
          a: [
            'Inicie o “Visualizador web” pelo menu e leia o código QR para navegar pela biblioteca no navegador de um celular ou tablet na mesma rede. Use apenas em redes confiáveis, como a da sua casa.',
          ],
        },
      ],
    },
    {
      title: 'Suporte',
      items: [
        {
          id: 'report',
          q: 'Encontrei um bug. O que devo fazer?',
          a: [
            'Envie por “Menu” → “Ajuda” → “Enviar comentários” no aplicativo: assim você pode anexar a versão do app e o sistema operacional, agilizando a análise. Se o aplicativo não abrir, use a página de Feedback deste site ou o GitHub Issues.',
          ],
        },
      ],
    },
  ],
}

export default faq
