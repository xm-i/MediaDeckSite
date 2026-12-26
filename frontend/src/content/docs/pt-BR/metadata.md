---
title: Painel de detalhes e classificação
description: Informações exibidas no painel de detalhes, edição de classificação e descrição, data da foto e câmera, e como lidar com erros de leitura.
---

# Painel de detalhes e classificação

O painel de detalhes à direita exibe as informações dos arquivos selecionados. É nele que você edita classificação, descrição e marcas.

## Informações exibidas

::: figure docs-detail-pane
alt: Painel de detalhes com informações do arquivo, classificação, descrição e marcas. À direita, o mesmo painel com os metadados expandidos
caption: 'Painel de detalhes (à direita: com os metadados expandidos)'
items:
  - Classificação
  - Arquivo
  - 'Propriedades (data da foto, câmera etc.)'
  - Metadados
  - Descrição
  - Marcas
:::

| Item               | Descrição                                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| **Classificação**  | Clique para definir                                                                                                    |
| **Arquivo**        | Nome e caminho do arquivo                                                                                              |
| **Número de usos** | Quantas vezes o arquivo foi aberto pelo MediaDeck                                                                      |
| **Propriedades**   | Datas de criação, modificação, último acesso, adição e foto, além de câmera, lente, tamanho do arquivo e resolução     |
| **Metadados**      | Expanda para ver EXIF, formato, codecs e duração de vídeos, contagem de páginas de PDFs e mais                         |
| **Descrição**      | Nota livre; pesquisável com `prop.Description`                                                                         |
| **Marcas**         | Consulte [Marcas](/docs/tags)                                                                                          |

As alterações são salvas imediatamente. Ao selecionar vários arquivos, você pode editar a classificação e as marcas de todos de uma vez (a descrição só pode ser editada com um único arquivo selecionado). Informações diferentes entre os arquivos aparecem como total, intervalo ou número de arquivos por valor.

Na grade, na lista, no visualizador de detalhes (incluindo tela cheia e apresentação de slides) e na comparação lado a lado, você também pode classificar rapidamente com as teclas numéricas (<kbd>1</kbd> a <kbd>5</kbd> para classificar, <kbd>0</kbd> para remover a classificação; o teclado numérico também funciona). Na grade e na lista, a classificação é aplicada a todos os arquivos selecionados; no visualizador de detalhes, apenas ao arquivo exibido, e na comparação lado a lado, apenas à imagem ativa. Se ativar **Ir para o próximo arquivo após classificar** em **Configurações / Settings** &gt; **Interface** &gt; **Classificação**, o visualizador de detalhes e a tela cheia avançam automaticamente após pressionar uma tecla numérica (não avança durante a apresentação de slides).

## Data da foto e câmera

- A data da foto é lida do EXIF em imagens e da data de criação gravada no arquivo em vídeos.
- Se não houver essa informação, o campo fica em branco (o MediaDeck não preenche com a data do arquivo).
- Você pode ordenar, agrupar e pesquisar por data da foto, câmera e lente (por exemplo `prop.TakenTime` ou `prop.CameraModel`).

## Atualizar metadados

Depois de editar um arquivo fora do app, escolha **Atualizar somente os metadados** no menu de contexto para reler suas informações. Locais definidos manualmente no mapa são mantidos.

## Erros de leitura

Arquivos corrompidos e arquivos compactados ilegíveis também são adicionados sem miniatura, com um aviso. O painel de detalhes exibe **Erro de leitura** e estes botões:

- **Analisar novamente**: tenta ler o arquivo outra vez (útil após atualizar para uma versão com suporte aprimorado).
- **Abrir pasta**: abre o Explorador de Arquivos para conferir o arquivo.

Você pode pesquisar arquivos com erro de leitura usando `prop.HealthStatus`.
