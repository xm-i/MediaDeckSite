---
title: Pesquisa
description: Tokens de pesquisa, linhas OR e exclusão, condições prop. e meta., e histórico de pesquisa.
---

# Pesquisa

Digite na barra de pesquisa para ver sugestões. Cada condição selecionada vira um token que você pode combinar livremente. Pressione <kbd>Ctrl</kbd>+<kbd>F</kbd> para ir para a barra de pesquisa.

## Tipos de condições

| Tipo                               | Descrição                                                                                                                                                                   |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Palavra-chave**                  | Arquivos cujo caminho contém o texto digitado. Confirmar sem escolher uma sugestão cria uma palavra-chave                                                                   |
| **Marca**                          | Sugerida por nome, pronúncia ou alias. Escolher uma marca pai também inclui os arquivos com suas marcas filhas                                                              |
| **Pasta** / **Álbum**              | Sugeridos pelo nome da pasta ou do álbum                                                                                                                                    |
| **Propriedade** (`prop.`)          | Compara resolução, tamanho do arquivo, classificação, datas e mais. Veja a tabela abaixo                                                                                    |
| **Metadados** (`meta.`)            | Pesquisa em chaves e valores de EXIF e outros metadados. Deixe a chave em branco para procurar em todas. Como examina todos os itens, pode demorar em bibliotecas grandes  |
| **Área do mapa**                   | Adicionada pelo botão **Listar esta área** no mapa (veja [Mapa](/docs/map))                                                                                                 |

## AND e OR

- As condições de uma mesma linha precisam ser todas atendidas (AND).
- Adicione outra linha com **+ OR** para mostrar arquivos que atendam a qualquer uma das linhas (OR). Linhas vazias somem automaticamente.
- A pasta ou o álbum selecionado no painel esquerdo e os filtros ativos valem para todas as linhas.

Exemplo: uma linha com a marca “Gato” e `prop.Rate >= 4`, e outra linha com a marca “Cachorro”, retorna fotos de gatos com classificação 4 ou maior, ou qualquer foto de cachorro.

::: figure docs-search-rows
alt: 'Duas linhas de condições na barra de pesquisa: a palavra-chave “bird” com classificação 4 ou maior e a pasta Mammals'
items:
  - Salvar como álbum inteligente
  - Tokens (palavra-chave e propriedade)
  - '“+ OR” (adiciona uma linha)'
  - Linha adicionada (token de pasta)
:::

## Omitir resultados

Clique com o botão direito em um token e escolha **Omitir resultados correspondentes** para buscar arquivos que não atendam àquela condição. Você também pode digitar uma palavra começando com `-` (por exemplo `-draft`). É possível omitir palavras-chave, marcas, propriedades, metadados e áreas do mapa.

## Propriedades (`prop.`)

Digite `prop.` para ver a lista de propriedades. Ao escolher uma, abre-se uma janela para definir o operador e o valor. Números e datas usam `>` `>=` `=` `<=` `<`; textos comparam por correspondência exata ou “contém”.

::: figure docs-prop-dialog
alt: Caixa de diálogo para criar condição de pesquisa por propriedade
:::

Exemplos: `prop.Width >= 3840`, `prop.Rate > 3`, `prop.TagCount = 0` (sem marcas)

| Propriedade                | Descrição                                                |
| -------------------------- | -------------------------------------------------------- |
| `Rate`                     | Classificação (0 também encontra arquivos sem classificação) |
| `Width`                    | Largura                                                  |
| `Height`                   | Altura                                                   |
| `UsageCount`               | Número de usos                                           |
| `TagCount`                 | Número de marcas                                         |
| `AlbumCount`               | Número de álbuns                                         |
| `AspectRatio`              | Proporção (largura ÷ altura; acima de 1 é paisagem)      |
| `FileSize`                 | Tamanho do arquivo (ex.: 400MB; 1,5GB)                   |
| `Duration`                 | Duração (ex.: 600; 10:00; 10m; 1h30m)                    |
| `CreationTime`             | Data de criação                                          |
| `ModifiedTime`             | Data de modificação                                      |
| `LastAccessTime`           | Data do último acesso                                    |
| `RegisteredTime`           | Data de adição                                           |
| `TakenTime`                | Data da foto                                             |
| `MediaType`                | Tipo de mídia                                            |
| `HealthStatus`             | Status de leitura                                        |
| `IsExists`                 | O arquivo existe                                         |
| `IsInvalid`                | Arquivo inválido                                         |
| `IsAutoGeneratedThumbnail` | Miniatura gerada automaticamente                         |
| `IsUnderFolderGroup`       | Em um grupo de pastas                                    |
| `Description`              | Descrição                                                |
| `DirectoryPath`            | Caminho da pasta                                         |
| `FilePath`                 | Caminho do arquivo                                       |
| `CameraMake`               | Fabricante da câmera                                     |
| `CameraModel`              | Modelo da câmera                                         |
| `LensModel`                | Lente                                                    |

## Salvar uma pesquisa

Salve pesquisas frequentes como [álbum inteligente](/docs/repository) usando o botão Salvar no lado esquerdo da barra de pesquisa. Ordenações e filtros podem ser salvos como predefinições (veja [Ordenação, filtros e agrupamento](/docs/sort-filter-group)).

## Histórico

Cada alteração na pesquisa fica registrada no histórico. Navegue com <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> ou os botões Voltar e Avançar do mouse.
