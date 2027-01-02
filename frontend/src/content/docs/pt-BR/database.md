---
title: Estrutura do banco de dados
description: Tabelas e diagrama ER do banco de dados SQLite em que o MediaDeck salva sua biblioteca, e o que observar ao consultá-lo ou editá-lo diretamente com outras ferramentas.
---

# Estrutura do banco de dados

O MediaDeck salva as informações da sua biblioteca, como arquivos registrados, marcas, álbuns e locais, em um único banco de dados SQLite. Esta página é uma referência para usuários avançados que querem consultar ou editar esse banco de dados diretamente com uma ferramenta SQLite externa.

::: note
Editar o banco de dados diretamente não tem suporte e é feito inteiramente por sua conta e risco. Se a integridade for quebrada, o MediaDeck pode deixar de iniciar ou você pode perder informações da biblioteca. Se quiser apenas ver o conteúdo, é mais seguro abrir uma cópia do arquivo.
:::

## Onde fica o banco de dados

O banco de dados é o arquivo `pix.db` na pasta de dados. Você pode abrir a pasta de dados em **Abrir pasta de dados**, dentro de **Configurações / Settings** &gt; **Ambiente** &gt; **Dados** (para usar outro local, consulte [Configurações](/docs/settings)).

A mesma pasta também contém estes arquivos.

| Arquivo | Conteúdo |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | Arquivos temporários com as alterações em gravação (modo WAL). Sempre trate-os como um conjunto com `pix.db` |
| `pix.db.bak-v<versão>-<data>` | Backup do banco de dados. Além do backup automático criado antes de uma atualização mudar a estrutura, há backups com sufixo `-manual` (criados na tela Manutenção) e `-restore` (criados automaticamente antes de uma restauração) |

## Antes de editar

Se você precisa apenas criar ou restaurar backups, faça isso pelo aplicativo em **Menu** &gt; **Manutenção** ([Ferramentas](/docs/tools)). Para editar diretamente em uma ferramenta externa, siga os passos abaixo.

1. Feche o MediaDeck e confira no Gerenciador de Tarefas que nenhum `MediaDeck.exe` continua em execução. Editar com o MediaDeck aberto pode entrar em conflito com as gravações dele, fazendo perder alterações ou danificando o banco de dados.
2. Faça backup de `pix.db` copiando-o para outro lugar, junto com `pix.db-wal` e `pix.db-shm`, se existirem.
3. Não exclua apenas `pix.db-wal` e `pix.db-shm` nem mova apenas `pix.db`. O arquivo `-wal` pode conter alterações que ainda não foram gravadas em `pix.db`. Normalmente elas são gravadas e os arquivos removidos quando o MediaDeck é fechado.
4. Depois de abrir o banco de dados em uma ferramenta externa, execute primeiro `PRAGMA foreign_keys = ON;`. Por padrão, o SQLite não aplica as chaves estrangeiras nem as exclusões ligadas a elas, então ele não se comportaria como o MediaDeck e deixaria linhas em outras tabelas.

## Diagrama ER

::: diagram db-schema
alt: Diagrama ER do banco de dados do MediaDeck. MediaItems fica no centro, ligado às informações adicionais de cada tipo (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), aos locais (Positions, PositionAddresses), às marcas (Tags, TagAliases, TagCategories, MediaItemTags), aos álbuns (Albums, MediaItemAlbums), ao histórico de visualização (MediaItemViewHistories) e às propriedades personalizadas (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions fica à parte.
caption: Tabelas e relações da versão {version} do banco de dados. Clique no diagrama para abri-lo em tamanho real. PK é uma chave primária, FK uma chave estrangeira e UK uma coluna única. As linhas tracejadas são relações em que o pai é opcional (pode ser NULL).
:::

## Tabelas

| Tabela | Conteúdo |
| --- | --- |
| `MediaItems` | Uma linha por arquivo registrado na biblioteca: caminho, tamanho, resolução, datas, classificação, favorito, descrição, hashes, local e mais |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | Informações adicionais por tipo (um para um com `MediaItems`, como a posição de reprodução, a página ou o arquivo interno usado na miniatura, e a posição em que a reprodução do vídeo parou) |
| `Positions` | Locais (um par de latitude e longitude) e o nome exibido |
| `PositionAddresses` | Hierarquia de endereço de um local (país, estado/província, cidade etc.; locais que não foram consultados não têm linhas) |
| `Tags` | Marcas (nome, pronúncia, descrição, categoria, marca pai) |
| `TagAliases` | Aliases das marcas e sua pronúncia |
| `TagCategories` | Categorias de marcas |
| `MediaItemTags` | Quais marcas estão em quais arquivos |
| `Albums` | Álbuns (caminho, data de criação e condições de pesquisa dos álbuns inteligentes) |
| `MediaItemAlbums` | Quais arquivos estão em quais álbuns (com a data em que foram adicionados) |
| `MediaItemViewHistories` | Histórico de visualização (data `ViewedTime` e origem `ViewSource`) |
| `CustomProperties` | Definições de propriedades personalizadas (nome, tipo de valor, se permite vários valores, intervalo numérico, tipos de mídia de destino para exibição e disponibilidade etc.) |
| `CustomPropertyChoices` | Opções das propriedades personalizadas do tipo opção |
| `MediaItemCustomProperties` | Valores de propriedades personalizadas inseridos nos arquivos (arquivos sem valor não têm linhas) |
| `DbVersions` | A versão do banco de dados (uma única linha) |

As principais colunas de `MediaItems` são as seguintes.

| Coluna | Conteúdo |
| --- | --- |
| `MediaType` | Tipo. 0: imagem, 1: vídeo, 2: PDF, 3: arquivo compactado, 4: grupo de pastas, 99: desconhecido |
| `FilePath` / `DirectoryPath` | Caminho completo do arquivo e sua pasta pai. `FilePath` é único, sem diferenciar maiúsculas e minúsculas |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | Classificação, favorito (0 / 1), número de usos e descrição |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | Data da captura, de criação, de modificação, de registro e da última visualização |
| `Latitude` / `Longitude` | Local. Aponta para uma linha de `Positions`. NULL se não houver local |
| `IsExists` / `IsCloudOnly` | Se o arquivo é encontrado (0 / 1) e se o conteúdo está somente na nuvem e ainda não foi baixado para este PC (0 / 1) |
| `HealthStatus` / `ErrorMessage` | Se o arquivo pôde ser lido (0: normal, 1: erro de leitura, 2: ainda não lido) e os detalhes do erro |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | Onde fica a imagem da miniatura (um caminho relativo a `thumbs` na pasta de dados) e onde fica a imagem original definida como miniatura (um caminho relativo a `thumbnail-sources` na pasta de dados; NULL se nenhuma foi definida ou mantida) |

Em `Tags`, `ParentTagId` é o `TagId` da marca pai, ou NULL para uma marca de nível superior.

Em `CustomProperties`, `ValueType` é o tipo de valor (0: Texto, 1: Número, 2: Data, 3: Sim/Não, 4: Opção), e `InputMediaTypes` e `UnavailableMediaTypes` armazenam os tipos de mídia de destino como combinação de bits (1: imagem, 2: vídeo, 4: PDF, 8: arquivo compactado, 16: grupo de pastas). Em `MediaItemCustomProperties`, texto e datas (`yyyy-MM-dd`) ficam em `Value`, números e Sim/Não (0 / 1) ficam em `NumberValue`, e opções ficam em `CustomPropertyChoiceId`.

## Colunas salvas como JSON

| Coluna | Conteúdo |
| --- | --- |
| `MediaItems.Metadata` | Metadados lidos do arquivo, no formato `{"Entries":[{"Key":"…","Value":"…"}]}`. Todos os valores são cadeias de texto. São regravados quando você os lê de novo com **Atualizar somente os metadados** |
| `MediaItems.AdditionalInfo` | Não é usada no momento |
| `Albums.SmartSearchConditionJson` | Condições de pesquisa de um álbum inteligente. NULL indica um álbum comum. O formato é interno do MediaDeck e pode mudar entre versões, então não o edite. Álbuns inteligentes não têm linhas em `MediaItemAlbums`; seus arquivos são reunidos pelas condições de pesquisa |

## Formato dos valores

- As cadeias de texto são comparadas sem diferenciar maiúsculas e minúsculas (agrupamento `NOCASE`). O mesmo vale para a unicidade dos nomes de marcas, caminhos de arquivo, caminhos de álbum, nomes de propriedades personalizadas e nomes de opção.
- Datas e horas são cadeias no formato `2026-12-21 13:45:00.1234567`.
- Valores booleanos são 0 e 1.

## Mantendo os dados consistentes

- Sempre que possível, exclua arquivos e marcas pelo MediaDeck. Se você excluir uma linha de `MediaItems` com as chaves estrangeiras ativadas, as ligações com marcas, álbuns, propriedades personalizadas e histórico de visualização e as linhas de cada tipo também são excluídas, mas as imagens das miniaturas em `thumbs` e as imagens originais em `thumbnail-sources` permanecem.
- Não altere `Version` em `DbVersions`. O MediaDeck lê esse valor a cada inicialização para decidir se deve atualizar a estrutura do banco de dados.
- Ao terminar de editar, confira se `PRAGMA integrity_check;` retorna `ok` e se `PRAGMA foreign_key_check;` não retorna nada.
- Se o MediaDeck não iniciar mais, mantenha-o fechado, exclua `pix.db`, `pix.db-wal` e `pix.db-shm` da pasta de dados e coloque de volta os arquivos do seu backup. Os detalhes dos erros de inicialização ficam registrados em `log`, na pasta de dados.

## Atualizações do MediaDeck e versão do banco de dados

Atualizar o MediaDeck pode adicionar tabelas ou colunas. Quando isso acontece, o MediaDeck primeiro cria, na inicialização, um backup da estrutura antiga (`pix.db.bak-v<versão>-<data>`) e depois atualiza a estrutura. Você pode conferir a versão atual com `SELECT Version FROM DbVersions;`. Para proteger seus dados, um banco de dados atualizado por um MediaDeck mais novo não pode ser aberto por um MediaDeck mais antigo.

| Versão | Mudança |
| --- | --- |
| 2 | Índices para pesquisa por pasta e hash adicionados a `MediaItems` |
| 3 | Tamanho da miniatura grande (`LargeThumbnailSize`) adicionado a `MediaItems` |
| 4 | Nomes de marcas duplicados mesclados e nomes em `Tags` tornados únicos |
| 5 | Colunas de informações da captura (como `TakenTime`) adicionadas a `MediaItems` |
| 6 | Marca pai (`ParentTagId`) adicionada a `Tags` |
| 7 | Condições de pesquisa dos álbuns inteligentes (`SmartSearchConditionJson`) adicionadas a `Albums` |
| 8 | Estado de leitura do arquivo (`HealthStatus`, `ErrorMessage`) adicionado a `MediaItems` |
| 9 | Posição de reprodução da miniatura (`ThumbnailTime`) adicionada a `VideoFiles` |
| 10 | `PdfFiles` e `ArchiveFiles` adicionadas |
| 11 | `FolderGroupFiles` adicionada |
| 12 | Posição em que a reprodução parou (`ResumeTime`) adicionada a `VideoFiles` |
| 13 | Data da última visualização (`LastViewedTime`) adicionada a `MediaItems` e tabela de histórico de visualização (`MediaItemViewHistories`) adicionada |
| 14 | Favorito (`IsFavorite`) adicionado a `MediaItems` |
| 15 | Tabelas de propriedades personalizadas (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) adicionadas |
| 16 | `PositionNameDetails` e as colunas `BoundingBox*` de `Positions` removidas, e chave primária de `PositionAddresses` alterada para usar `SequenceNumber` |
| 17 | `InputMediaTypes` adicionado a `CustomProperties` para tipos de mídia que exibem campo de entrada mesmo sem valor |
| 18 | Caminho relativo da imagem original definida como miniatura (`ThumbnailSourceFileName`) adicionado a `MediaItems` |
| 19 | `UnavailableMediaTypes` adicionado a `CustomProperties` para tipos de mídia em que não é possível inserir valores |
| 20 | Status somente na nuvem (`IsCloudOnly`) adicionado a `MediaItems` |

Um banco de dados atualizado a partir de uma versão antiga pode diferir um pouco de um recém-criado nos detalhes de restrições e índices. Consulte as definições exatas com `SELECT sql FROM sqlite_master;`.
