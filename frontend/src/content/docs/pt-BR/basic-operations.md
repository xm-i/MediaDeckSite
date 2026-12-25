---
title: Tela e operações básicas
description: Partes da janela principal, guias e janelas, os quatro modos de exibição e como abrir, copiar, renomear, mover e remover arquivos.
---

# Tela e operações básicas

## Partes da janela principal

::: figure docs-main-window
alt: 'Janela principal do MediaDeck: lista de pastas à esquerda, grade de miniaturas no centro e painel de detalhes à direita'
items:
  - Guias
  - Menu
  - 'Painel esquerdo (pastas, álbuns, marcas)'
  - 'Barra de ferramentas (barra de pesquisa, Ordenar, Agrupar, Filtro)'
  - Visualizador
  - Painel de detalhes
  - 'Barra de status (seletor de modo, tamanho das miniaturas)'
:::

| Área                     | O que exibe                                                                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Barra de título**      | Guias, avisos de **Alterações de arquivos (N)** e **Atualização** (somente quando disponíveis) e o botão **Menu**                         |
| **Painel esquerdo**      | Listas de **pastas**, **álbuns** e **marcas**. A seleção define o escopo exibido                                                          |
| **Barra de ferramentas** | Barra de pesquisa, **Ordenar**, **Agrupar** e **Filtro**                                                                                  |
| **Visualizador**         | Resultados da pesquisa em quatro modos: grade, lista, detalhes e mapa                                                                     |
| **Painel de detalhes**   | Informações do arquivo selecionado, classificação, descrição e marcas                                                                     |
| **Barra de status**      | Contagem e tempo de pesquisa, seletor de modo, tamanho das miniaturas, **Exibir** (informações sobrepostas) e tarefas em segundo plano    |

Arraste as bordas entre os painéis para ajustar a largura. O painel esquerdo e o painel de detalhes podem ser ocultados ou exibidos pelos botões no topo de cada painel ou com <kbd>Ctrl</kbd>+<kbd>B</kbd> (painel esquerdo) e <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> (painel de detalhes). Quando estiverem ocultos, use os botões nas bordas da janela para abri-los. Em **Configurações / Settings** &gt; **Interface** &gt; **Barra de ferramentas**, você pode mover Ordenar, Agrupar e Filtro para o painel esquerdo.

O **Menu** reúne Gerenciador de marcas, Gerenciador de pastas, Detector de arquivos duplicados, Estatísticas, Visualizador web, Manutenção, Configurações / Settings, Ajuda (Sobre o MediaDeck, Informações de licença, Enviar comentários, Console de log) e Sair.

## Guias e janelas

- Pressione <kbd>Ctrl</kbd>+<kbd>T</kbd> para abrir uma nova guia e <kbd>Ctrl</kbd>+<kbd>W</kbd> para fechar. A nova guia herda o estado da última guia utilizada.
- Cada guia salva suas próprias condições de pesquisa, ordenação, filtros, agrupamento, modo de exibição, largura dos painéis e expansão da árvore, restaurando tudo na próxima inicialização. A posição e o tamanho da janela também são lembrados e restaurados ao iniciar novamente.
- Arraste uma guia para reordená-la, movê-la para a barra de guias de outra janela ou soltá-la fora da janela para destacá-la em uma nova janela.
- Para renomear uma guia, além de clicar com o botão direito e escolher **Renomear guia**, você pode clicar duas vezes nela ou selecioná-la e pressionar <kbd>F2</kbd>.
- Clique com o botão direito em uma guia para **Renomear guia**, **Mover a guia para uma nova janela**, **Mover a guia para outra janela** ou **Fechar guia**.
- Ao fechar uma janela que ainda tem guias abertas, você pode movê-las para outra janela ou fechá-las diretamente.
- Para evitar fechar guias sem querer, oculte o botão Fechar em **Configurações / Settings** &gt; **Interface** &gt; **Guias** (ainda é possível fechá-las pelo menu de contexto).

## Os quatro modos de exibição

Alterne entre eles pelos botões na barra de status.

| Modo         | O que exibe                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| **Grade**    | Miniaturas. Ajuste o tamanho na barra de status e use **Exibir** para mostrar sobreposição ou detalhes        |
| **Lista**    | Tabela com nome do arquivo, resolução, tamanho, data de criação e classificação                               |
| **Detalhes** | Prévia grande com uma faixa de miniaturas abaixo. Consulte [Visualizador de detalhes](/docs/viewer)           |
| **Mapa**     | Arquivos com localização exibidos em um mapa. Consulte [Mapa](/docs/map)                                      |

Na grade, ao passar o mouse sobre um vídeo e aguardar um instante, uma prévia sem som começa a tocar a partir da posição da miniatura. Mova o cursor para a esquerda ou para a direita para mudar a posição e afaste-o para parar (pode ser desativado em **Configurações / Settings** &gt; **Interface** &gt; **Reprodução de vídeo**).

Quando há muitos itens, os resultados carregam em lotes. Clique em **Carregar mais** ao final da lista para exibir o restante (os tamanhos dos lotes podem ser alterados em **Configurações / Settings** &gt; **Pesquisa**).

## Abrir arquivos

- Pressione <kbd>Enter</kbd> ou clique duas vezes para abrir o arquivo no programa externo padrão definido para aquele tipo de mídia ou, se nenhum estiver configurado, no aplicativo associado pelo Windows (grupos de pastas abrem a própria pasta dentro do MediaDeck).
- Para visualizar arquivos dentro do MediaDeck, mude para o modo [Detalhes](/docs/viewer).
- Outros programas registrados em [Programas externos](/docs/settings) aparecem no menu de contexto como **Abrir com &lt;nome da ferramenta&gt;** (ou **Abrir com um programa externo** se o nome da ferramenta estiver vazio).
- Em vídeos, **Reproduzir a partir da posição da miniatura** e, em PDFs e arquivos compactados, **Mostrar a partir da página da miniatura** abrem o arquivo diretamente no ponto usado como miniatura.

## Operações de arquivo

Clique com o botão direito em um arquivo (ou em vários selecionados) para acessar estas ações:

| Ação                                                      | O que faz                                                                                                                           |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Abrir pasta**                                           | Abre o Explorador de Arquivos com o arquivo selecionado                                                                             |
| **Copiar caminho do arquivo** / **Copiar arquivo**        | Permite colar o caminho ou o arquivo em outros aplicativos                                                                          |
| **Copiar imagem**                                         | Copia a imagem em si para a área de transferência                                                                                   |
| **Renomear...** (<kbd>F2</kbd>)                           | Altera o nome do arquivo; classificação e marcas são preservadas                                                                    |
| **Mover para...**                                         | Escolhe um destino na árvore de pastas adicionadas (apenas dentro da biblioteca)                                                    |
| **Mover para a Lixeira**                                  | Envia o arquivo para a Lixeira do Windows; o arquivo pode ser restaurado, mas as marcas e informações no MediaDeck são perdidas     |
| **Remover da biblioteca** (<kbd>Delete</kbd>)             | Remove o registro da biblioteca; o arquivo no disco permanece intacto                                                               |

Também há **Adicionar ao álbum**, **Comparar lado a lado** (quando de 2 a 4 imagens estiverem selecionadas; veja [Visualizador de detalhes](/docs/viewer)), **Regenerar miniatura...**, **Atualizar somente os metadados** e **Analisar novamente**. Arraste arquivos para o Explorador de Arquivos ou outro aplicativo para copiá-los.

::: figure docs-context-menu
alt: Menu de contexto exibido ao clicar com o botão direito em um arquivo
caption: Menu de contexto de um arquivo
:::

## Soltar arquivos para adicionar

Arraste arquivos ou pastas do Explorador de Arquivos para o visualizador. Se estiverem fora das pastas já adicionadas, o MediaDeck pergunta se você deseja adicionar a pasta (ou a pasta que contém o arquivo) à biblioteca e, em seguida, adiciona e inicia a verificação.

## Voltar e avançar

Cada mudança na pesquisa fica registrada no histórico. Use <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> ou os botões Voltar e Avançar do mouse para navegar entre pesquisas anteriores.
