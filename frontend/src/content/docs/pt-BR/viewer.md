---
title: Visualizador de detalhes
description: Zoom, tela cheia, apresentação de slides, controles de vídeo e retomada de reprodução, páginas de PDFs e arquivos compactados, comparação lado a lado e abertura em programas externos.
---

# Visualizador de detalhes

Mude para **Detalhes** na barra de status para ver o arquivo selecionado em tamanho grande, com uma faixa de miniaturas logo abaixo.

## Operações básicas

::: figure docs-detail-viewer
alt: Modo de detalhes com prévia grande e faixa de miniaturas abaixo
items:
  - Prévia
  - Faixa de miniaturas
  - Apresentação de slides
:::

- Pressione <kbd>←</kbd> / <kbd>→</kbd> para ir ao arquivo anterior ou próximo.
- Gire a roda do mouse sobre uma imagem para aplicar zoom e arraste para mover a área exibida enquanto estiver ampliada. Clique duas vezes para alternar entre ajustar à tela e tamanho real (ou 2× se a imagem for menor que a tela). Gire a roda sobre a faixa de miniaturas para alternar entre arquivos.
- Pressione <kbd>F11</kbd> para exibir apenas a prévia em tela cheia (a barra lateral e a pesquisa ficam ocultas). Pressione <kbd>F11</kbd> ou <kbd>Esc</kbd> para sair.

## Apresentação de slides

Clique no botão de apresentação de slides ou pressione <kbd>F5</kbd> para iniciar em tela cheia a partir do arquivo atual.

- Mova o mouse para exibir a barra de controles. Escolha o intervalo (em segundos) e a ordem aleatória; suas escolhas ficam salvas.
- Pressione <kbd>Space</kbd> para pausar ou retomar e <kbd>Esc</kbd> para encerrar.

## Vídeos

A barra abaixo do vídeo reúne os controles mais usados.

| Controle                                                | Observações                                                                 |
| ------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Reproduzir / Pausar**                                 |                                                                             |
| **Reproduzir do início**                                | Começa do início mesmo quando há uma posição salva                          |
| **Voltar 10 segundos** / **Avançar 10 segundos**        | <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>Shift</kbd>+<kbd>→</kbd> pulam 5 s     |
| **Velocidade de reprodução**, **Mudo**                  | Volume e mudo são mantidos no próximo vídeo                                 |

Para vídeos de 5 minutos ou mais, o MediaDeck lembra onde você parou e retoma a reprodução ao abri-los novamente (vídeos com menos de 10 segundos assistidos ou quase no final começam do início). A posição também é compartilhada com o Visualizador web. Essa opção pode ser desativada em **Configurações / Settings** &gt; **Interface** &gt; **Reprodução de vídeo**.

Em **Mais opções** (...), você encontra:

::: figure docs-video-controls
alt: Barra de controles de vídeo e menu Mais opções
:::

- **Repetir** e repetição A-B (**Definir o ponto A** / **Definir o ponto B**)
- **Faixa de áudio** e **Legendas**
- **Definir o quadro atual como miniatura**
- **Salvar imagem estática** (salva em PNG na pasta `Imagens\MediaDeck`)

## PDFs e arquivos compactados

- Páginas de PDFs e imagens dentro de arquivos ZIP, 7z e RAR são exibidas uma página por vez. Vire-as com <kbd>PageUp</kbd> / <kbd>PageDown</kbd> ou a roda do mouse (<kbd>←</kbd> / <kbd>→</kbd> continuam alternando entre arquivos). O número da página atual aparece no canto inferior direito.
- Use **Mostrar a partir da página da miniatura** no menu de contexto para abrir o arquivo na página usada na miniatura.

## Comparar lado a lado

Selecione de 2 a 4 imagens na grade ou na lista, clique com o botão direito e escolha **Comparar lado a lado** para vê-las lado a lado.

- Abaixo de cada imagem aparecem nome do arquivo, resolução, tamanho, classificação e data da foto; a maior resolução e o maior tamanho de arquivo ficam destacados.
- **Sincronizar zoom e movimento** vem ativado por padrão: dar zoom (roda do mouse ou clique duplo) ou arrastar uma imagem move as outras junto. Desative para ajustar cada uma separadamente; ao reativar, a diferença entre elas é mantida.
- Clique em uma imagem ou use <kbd>←</kbd> / <kbd>→</kbd> para escolher qual está ativa; depois pressione as teclas numéricas (<kbd>1</kbd> a <kbd>5</kbd>, <kbd>0</kbd>) para classificar ou edite marcas e descrição no painel de detalhes.
- Use o botão **Remover da comparação** em cada imagem para descartar candidatas uma a uma (os arquivos não são excluídos). Remova a última imagem ou pressione <kbd>Esc</kbd> (ou o botão **Fechar**) para encerrar a comparação.

## Abrir com programas externos

Você também pode abrir arquivos nos aplicativos cadastrados em **Programas externos** nas configurações. Para programas com **Argumentos com posição**, use **Abrir com &lt;nome da ferramenta&gt; a partir da posição da miniatura** ou **a partir da página da miniatura** (ou “Abrir com um programa externo...” se não houver nome) para abrir vídeos no instante exato ou PDFs e arquivos compactados na página certa (veja [Configurações](/docs/settings)).
