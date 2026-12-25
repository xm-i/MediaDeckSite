---
title: Marcas
description: Como atribuir marcas aos arquivos, gerenciar categorias, pronúncia, aliases e marcas pai, e usar a lista de marcas na barra lateral.
---

# Marcas

As marcas podem ter pronúncia e aliases, permitindo que “Mt. Fuji”, “Fujisan” e “富士山” encontrem sempre a mesma marca. Você também pode organizá-las em categorias e criar relações de marca pai e filha.

## Atribuir marcas a arquivos

1. Selecione um arquivo. Selecionar vários permite aplicar marcas a todos de uma vez.
2. Digite em **Adicionar marcas...** no painel de detalhes. As marcas cujos nomes, pronúncias ou aliases corresponderem aparecem como sugestões; escolha uma para aplicá-la.
3. Se você confirmar um nome que ainda não existe, a janela **Criar nova marca** será aberta. Preencha pronúncia, categoria, descrição e aliases da marca antes de criar. Também é possível criar uma nova categoria ali mesmo.

Clique com o botão direito em uma marca no painel de detalhes para **Copiar nome da marca**, **Abrir o Gerenciador de marcas** ou **Remover marca**.

::: figure docs-tag-input
alt: Sugestões de marcas exibidas no campo de marcas do painel de detalhes
:::

## Lista de marcas na barra lateral

- A guia **Marcas** no painel esquerdo exibe suas marcas. Você pode ordenar por número de usos ou nome, filtrar por nome e ir direto para uma categoria.
- Clique em uma marca para mostrar seus arquivos. <kbd>Ctrl</kbd>+clique adiciona a marca à pesquisa atual com AND.
- Arraste arquivos sobre uma marca para aplicá-la.

## Gerenciador de marcas

Organize suas marcas em **Menu** &gt; **Gerenciador de marcas**.

::: figure docs-tag-manager
alt: 'Janela Gerenciador de marcas: categorias à esquerda, lista de marcas no centro e detalhes da marca selecionada à direita'
items:
  - Categoria de marcas
  - Lista de marcas (quando a marca pai está em outra categoria, o nome dela aparece acima)
  - Nome da marca e pronúncia
  - Marca pai
  - Aliases da marca
:::

| Campo                   | Descrição                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Categoria de marcas** | Agrupamentos como “Pessoas” ou “Lugares”. Ao excluir uma categoria, suas marcas vão para “Sem categoria”       |
| **Nome da marca**       | Não é permitido criar duas marcas com o mesmo nome                                                             |
| **Pronúncia**           | Forma de leitura usada também na pesquisa                                                                      |
| **Marca pai**           | Consulte “Marcas pai” abaixo                                                                                   |
| **Descrição**           | Nota ou observação livre                                                                                       |
| **Aliases da marca**    | Outros nomes (também com pronúncia opcional), aceitos na pesquisa                                              |

**Excluir marca** remove a marca de todos os arquivos. Essa ação não pode ser desfeita.

## Marcas pai

Você pode aninhar marcas, por exemplo “Gato” e “Cachorro” abaixo de “Animal”. Ao pesquisar ou filtrar pela marca pai, os arquivos com as marcas filhas também são exibidos.

- Na lista do Gerenciador de marcas, arraste uma marca sobre outra para torná-la filha. Solte em uma área vazia para remover a marca pai.
- Você também pode pesquisar e selecionar a marca no campo **Marca pai**.
- Ao excluir uma marca que tem filhas, elas passam a ficar vinculadas à marca pai da marca excluída.
