---
title: Visualizador de detalhes
description: Zoom, tela cheia, apresentação de slides, controles de vídeo, páginas de PDFs e arquivos compactados, e abertura em programas externos.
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
- Gire a roda do mouse sobre uma imagem para aplicar zoom ou sobre a faixa de miniaturas para alternar entre arquivos.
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
| **Voltar 10 segundos** / **Avançar 10 segundos**        | <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>Shift</kbd>+<kbd>→</kbd> pulam 5 s     |
| **Velocidade de reprodução**, **Mudo**                  | Volume e mudo são mantidos no próximo vídeo                                 |

Em **Mais opções** (...), você encontra:

::: figure docs-video-controls
alt: Barra de controles de vídeo e menu Mais opções
:::

- **Repetir** e repetição A-B (**Definir o ponto A** / **Definir o ponto B**)
- **Faixa de áudio** e **Legendas**
- **Definir o quadro atual como miniatura**
- **Salvar imagem estática** (salva em PNG na pasta `Imagens\MediaDeck`)

## PDFs e arquivos compactados

- Arquivos ZIP, 7z e RAR exibem as imagens internas como páginas. Vire-as com <kbd>PageUp</kbd> / <kbd>PageDown</kbd> ou a roda do mouse (<kbd>←</kbd> / <kbd>→</kbd> continuam alternando entre arquivos).
- Use **Mostrar a partir da página da miniatura** no menu de contexto para abrir o arquivo na página usada na miniatura.

## Abrir com programas externos

Você também pode abrir arquivos nos aplicativos cadastrados em **Programas externos** nas configurações. Para programas com **Argumentos com posição**, use **Abrir com &lt;nome da ferramenta&gt; a partir da posição da miniatura** ou **a partir da página da miniatura** (ou “Abrir com um programa externo...” se não houver nome) para abrir vídeos no instante exato ou PDFs e arquivos compactados na página certa (veja [Configurações](/docs/settings)).
