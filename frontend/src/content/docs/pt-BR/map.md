---
title: Mapa
description: Ver onde as fotos foram tiradas, filtrar por área do mapa e definir o local de arquivos sem coordenadas.
---

# Mapa

Mude para **Mapa** na barra de status para ver suas fotos e vídeos com dados de localização no ponto em que foram registrados.

## Dados de localização

- As coordenadas são lidas dos metadados (GPS) do arquivo durante a adição à biblioteca.
- As imagens do mapa são carregadas do OpenStreetMap.
- Para arquivos sem coordenadas, você pode definir um local manualmente (veja “Definir um local” abaixo).

## Navegar pelo mapa

- Arquivos próximos são agrupados em um único pino (cluster) que se divide conforme você amplia o mapa.
- A pesquisa e os filtros atuais também se aplicam ao mapa. Por exemplo, selecione o álbum “Viagens/2024” para ver apenas as fotos dessa viagem.

::: figure docs-map
alt: Visualização de mapa com pinos de fotos agrupados por local
items:
  - Cluster (o número indica a quantidade de itens)
  - Listar esta área
:::

## Listar esta área

Mova o mapa e clique em **Listar esta área**. Uma condição de “Área do mapa” correspondente à região visível é adicionada à barra de pesquisa e o modo muda para a grade. Remova a condição para voltar.

## Definir um local

Você pode definir um local para arquivos sem coordenadas ou corrigir uma posição incorreta.

- Selecione os arquivos, clique com o botão direito no mapa e escolha **Definir aqui o local de N itens selecionados**.
- Você também pode arrastar arquivos para o mapa usando **Definir o local aqui** (por exemplo, a partir da grade em outra janela).

::: figure docs-map-set-location
alt: 'Menu de contexto do mapa exibindo “Definir aqui o local de 3 itens selecionados”'
:::

::: note
Locais definidos manualmente são salvos apenas na biblioteca do MediaDeck; seus arquivos não são alterados e o local permanece mesmo quando você atualiza os metadados.
:::
