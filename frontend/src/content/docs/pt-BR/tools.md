---
title: Ferramentas
description: Detector de arquivos duplicados, confirmação de sincronização de arquivos, seleção e regeneração de miniaturas em massa e Estatísticas.
---

# Ferramentas

## Detector de arquivos duplicados

Em **Menu** &gt; **Detector de arquivos duplicados**, você encontra arquivos com conteúdo idêntico, mesmo quando têm nomes diferentes.

1. Escolha o **Método de comparação**. **1 MB inicial (rápido)** é mais veloz, mas raramente pode considerar arquivos diferentes como iguais. **Arquivo inteiro (preciso)** é exato.
2. Clique em **Iniciar detecção** para ver os grupos de duplicatas e o espaço recuperável.
3. Os arquivos que você não quiser manter podem ser movidos para a Lixeira ali mesmo.

Os hashes usados na comparação são calculados em segundo plano. Arquivos cujo hash ainda não foi calculado não entram na verificação.

::: figure docs-duplicates
alt: Janela Detector de arquivos duplicados exibindo grupos de arquivos idênticos
:::

## Confirmação de sincronização de arquivos

Quando arquivos são movidos, renomeados, excluídos ou adicionados fora do MediaDeck (como no Explorador de Arquivos), o aviso **Alterações de arquivos (N)** aparece na barra de título. Clique nele para abrir **Confirmação de sincronização de arquivos**.

- Use **Filtro de exibição** para alternar entre todos, movidos, excluídos, renomeados e adicionados.
- Em cada item, escolha **Aplicar** (atualiza a biblioteca) ou **Ignorar**. Os botões **Aplicar todos os exibidos** e **Ignorar todos os exibidos** tratam todos de uma vez.
- Ao aplicar uma movimentação ou renomeação, marcas e classificações são mantidas.

::: figure docs-file-sync
alt: Janela Confirmação de sincronização de arquivos listando arquivos adicionados, movidos e renomeados
:::

## Escolher uma miniatura

Clique com o botão direito em um arquivo e escolha **Regenerar miniatura...** para abrir **Selecionar miniatura**.

- Vídeos: avance até a cena desejada e clique em **Regenerar** (<kbd>,</kbd> <kbd>.</kbd> movem 1 quadro; <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> movem 1 segundo)
- PDFs: informe o número da página
- Arquivos compactados: escolha uma imagem interna
- Grupos de pastas: escolha um item dentro da pasta
- Para qualquer tipo, **Procurar outra imagem...** permite usar uma imagem personalizada

Depois de conferir a nova miniatura, clique em **Salvar**.

::: figure docs-thumbnail-picker
alt: Janela Selecionar miniatura com prévia de vídeo e comparação entre a miniatura atual e a nova
:::

## Regeneração de miniaturas em massa

Selecione vários arquivos e escolha **Regenerar miniatura...** para abrir **Regeneração de miniaturas em massa**.

- Defina o modo de criação de miniaturas para cada tipo de mídia, como a posição do vídeo ou a página do PDF.
- **Recriar da mesma forma que as miniaturas atuais**: usa o mesmo quadro, página ou imagem atual (útil depois de alterar o tamanho das miniaturas).
- **Tentar novamente os arquivos com erro de leitura**: inclui arquivos que não puderam ser lidos anteriormente.

::: figure docs-bulk-thumbnail-picker
alt: 'Janela Regeneração de miniaturas em massa: arquivos a processar à esquerda e configurações por tipo de mídia à direita'
:::

## Estatísticas

Em **Menu** &gt; **Estatísticas**, você confere o resumo da sua biblioteca.

- **Organização**: contagem de arquivos sem marcas, sem classificação e não encontrados
- **Quantidade e tamanho por tipo**
- **Quantidade por ano da foto** (o total sem data da foto também aparece ao final)
- **Uso de marcas (30 principais)**

Ao clicar em um item, a pesquisa da guia atual na janela principal é substituída pela condição correspondente (“Sem data da foto” não é clicável). Por exemplo, clique em “Sem marcas” para listar os arquivos ainda não marcados.

::: figure docs-statistics
alt: 'Janela Estatísticas: organização, quantidade por tipo, por ano da foto e uso de marcas'
:::

## Tarefas em segundo plano e logs

- Em **Tarefas em segundo plano**, na barra de status, você acompanha o progresso da adição de arquivos, atualização de metadados, cálculo de hashes e outras operações.
- Quando houver erros registrados, a contagem aparece na barra de status. Clique nela para abrir o **Console de log** (também disponível em **Menu** &gt; **Ajuda**).
