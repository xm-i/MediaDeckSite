---
title: Estrutura do banco de dados
description: Diagrama ER e definições de tabelas (todas as tabelas, colunas, restrições e índices) do banco de dados SQLite em que o MediaDeck salva sua biblioteca, e o que observar ao consultá-lo ou editá-lo diretamente com outras ferramentas.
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

O diagrama ER mostra apenas as colunas principais. Consulte as definições de tabelas abaixo para ver todas as colunas, restrições e índices.

## Lista de tabelas

| Tabela | Chave primária | Finalidade |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Informações básicas de cada arquivo registrado na biblioteca |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Informações adicionais para arquivos de imagem (não usada no momento) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Duração, rotação, posição da miniatura e posição de retomada de vídeos |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Número da página usada para a miniatura do PDF |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Nome da entrada usada para a miniatura do arquivo compactado |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Caminho relativo do item usado para a miniatura do grupo de pastas |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Pares de latitude/longitude e nomes exibidos por geocodificação reversa |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Hierarquia de endereço de um local (país, estado, cidade etc.) |
| [`Tags`](#tags) | `TagId` | Definições de marcas (categoria, marca pai, nome, pronúncia, descrição) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Aliases de marcas e sua pronúncia |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Categorias usadas para organizar marcas |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Tabela de associação entre arquivos e marcas |
| [`Albums`](#albums) | `AlbumId` | Definições de álbuns comuns e álbuns inteligentes |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Tabela de associação entre arquivos e álbuns comuns |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | Histórico de arquivos abertos |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Definições de propriedades personalizadas |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Opções para propriedades personalizadas do tipo opção |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | Valores de propriedades personalizadas inseridos nos arquivos |
| [`DbVersions`](#dbversions) | `Id` | Versão do esquema do banco de dados (uma única linha) |

## Definições de tabelas

Notação usada em cada definição de tabela:

- Tipo: classe de armazenamento do SQLite (`INTEGER` / `TEXT` / `REAL`)
- Restrições: `PK` (chave primária), `FK` (chave estrangeira), `UK` (índice único de coluna única), `NOT NULL`, `NULL` (aceita NULL), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (agrupamento sem diferenciar maiúsculas e minúsculas)

### `MediaItems`

Tabela central com as informações básicas de cada arquivo (ou grupo de pastas) registrado na biblioteca.

- **Chave primária**: `MediaItemId`
- **Chave estrangeira**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Índices**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID do item de mídia (autoincremento) |
| `MediaType` | `INTEGER` | `NOT NULL` | Tipo de mídia. `0`: imagem, `1`: vídeo, `2`: PDF, `3`: arquivo compactado, `4`: grupo de pastas, `99`: desconhecido |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Caminho completo da pasta pai |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Caminho completo do arquivo (ou pasta, em grupos de pastas). Único sem diferenciar maiúsculas e minúsculas |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Caminho relativo da imagem da miniatura (relativo a `thumbs/<tamanho>/` na pasta de dados). `NULL` se ainda não foi criada |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Tamanho em pixels da última miniatura normal criada (`0` se não houver) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Tamanho em pixels da última miniatura grande criada (em `thumbs/large/<tamanho>/`). `NULL` se ainda não foi criada |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Caminho relativo da cópia da imagem original definida como miniatura (relativo a `thumbnail-sources` na pasta de dados). `NULL` se nenhuma foi definida ou mantida |
| `Latitude` | `REAL` | `NULL`, `FK` | Latitude (graus). Combinada com `Longitude` para referenciar `Positions`. `NULL` se não houver local |
| `Longitude` | `REAL` | `NULL`, `FK` | Longitude (graus). Combinada com `Latitude` para referenciar `Positions`. `NULL` se não houver local |
| `Altitude` | `REAL` | `NULL` | Altitude (metros). `NULL` se indisponível |
| `FileSize` | `INTEGER` | `NOT NULL` | Tamanho do arquivo em bytes (`0` para grupos de pastas) |
| `Rate` | `INTEGER` | `NOT NULL` | Classificação. `-1` se não avaliado, `1`–`5` se avaliado |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Se é favorito (`0`: não, `1`: sim) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Número de usos (total acumulado de aberturas etc.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Texto da descrição (cadeia vazia se não preenchido) |
| `Width` | `INTEGER` | `NOT NULL` | Largura da resolução em pixels (`0` se indisponível) |
| `Height` | `INTEGER` | `NOT NULL` | Altura da resolução em pixels (`0` se indisponível) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Hash parcial para detecção de duplicados (SHA-256 do primeiro 1 MB em hexadecimal maiúsculo). `NULL` se não calculado |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Data e hora do cálculo de `PreHash` (hora local). `NULL` se não calculado ou pendente |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | Hash SHA-256 do arquivo inteiro (hexadecimal maiúsculo). Calculado apenas quando há colisão de `PreHash`; caso contrário `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Data e hora do cálculo de `FullHash` (hora local). `NULL` se não calculado |
| `CreationTime` | `TEXT` | `NOT NULL` | Data de criação no sistema de arquivos (hora local) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | Data de modificação no sistema de arquivos (hora local) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | Data do último acesso no sistema de arquivos (hora local) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Data e hora do registro na biblioteca (hora local) |
| `LastViewedTime` | `TEXT` | `NULL` | Data e hora da última abertura no MediaDeck (hora local). `NULL` se nunca aberto |
| `TakenTime` | `TEXT` | `NULL` | Data da captura (EXIF em imagens, criação do contêiner em vídeos; hora local). `NULL` se indisponível |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Fabricante da câmera extraído dos metadados. `NULL` se indisponível |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Modelo da câmera extraído dos metadados. `NULL` se indisponível |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Modelo da lente extraído dos metadados. `NULL` se indisponível |
| `IsExists` | `INTEGER` | `NOT NULL` | Se o arquivo (ou pasta) existe no disco (`0`: ausente, `1`: existe) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Sinalizador de arquivo inválido (`0` / `1`). Não usado no momento (sempre `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Se a miniatura foi gerada automaticamente com o método padrão (`0`: manual, `1`: automática) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Se o arquivo está dentro de um grupo de pastas (`0`: não, `1`: sim). Usado para ocultá-lo da lista normal |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Se o conteúdo está somente na nuvem e não foi baixado para este PC (`0`: não, `1`: sim) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Status de leitura do arquivo. `0`: normal, `1`: erro de leitura, `2`: ainda não lido (arquivo somente na nuvem registrado sem baixar) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Mensagem de erro quando a leitura ou o download falhou. `NULL` caso contrário |
| `AdditionalInfo` | `TEXT` | `NULL` | Coluna JSON reservada para expansão futura. Não usada no momento |
| `Metadata` | `TEXT` | `NULL` | Metadados JSON lidos do arquivo (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Informações adicionais para arquivos de imagem (um para um com `MediaItems`). Atualmente nenhuma linha é criada (reservada para o futuro/compatibilidade).

- **Chave primária**: `MediaItemId`
- **Chave estrangeira**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `Orientation` | `INTEGER` | `NULL` | Orientação da imagem. Não usada no momento |

### `VideoFiles`

Informações adicionais para arquivos de vídeo (um para um com `MediaItems`).

- **Chave primária**: `MediaItemId`
- **Chave estrangeira**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `Duration` | `REAL` | `NULL` | Duração do vídeo em segundos. `NULL` se indisponível |
| `Rotation` | `INTEGER` | `NULL` | Ângulo de rotação do vídeo em graus. `NULL` se não constar nos metadados |
| `ThumbnailTime` | `REAL` | `NULL` | Posição de reprodução (segundos) do quadro usado como miniatura. `NULL` se usar imagem personalizada ou registrado antes |
| `ResumeTime` | `REAL` | `NULL` | Posição (segundos) em que a reprodução parou no player integrado. `NULL` se nunca reproduzido, curto ou quase no fim |

### `PdfFiles`

Informações adicionais para arquivos PDF (um para um com `MediaItems`).

- **Chave primária**: `MediaItemId`
- **Chave estrangeira**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `ThumbnailPage` | `INTEGER` | `NULL` | Número da página usada como miniatura (iniciando em `1`). `NULL` se usar imagem personalizada ou registrado antes |

### `ArchiveFiles`

Informações adicionais para arquivos compactados (um para um com `MediaItems`).

- **Chave primária**: `MediaItemId`
- **Chave estrangeira**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Nome da entrada da imagem dentro do arquivo compactado usada como miniatura. `NULL` se usar imagem personalizada ou registrado antes |

### `FolderGroupFiles`

Informações adicionais para grupos de pastas (um para um com `MediaItems`).

- **Chave primária**: `MediaItemId`
- **Chave estrangeira**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Caminho relativo (a partir da pasta do grupo) do item usado como miniatura. `NULL` se usar imagem personalizada ou registrado antes |

### `Positions`

Locais identificados por pares de latitude/longitude e seu nome exibido obtido por geocodificação reversa.

- **Chave primária**: (`Latitude`, `Longitude`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Latitude (graus) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Longitude (graus) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Nome exibido do local. `NULL` se ainda não consultado ou sem correspondência |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Se os dados de endereço foram obtidos (`0`: não, `1`: sim) |

### `PositionAddresses`

Hierarquia de endereço (país, estado, cidade etc.) de um local. Locais não consultados não têm linhas.

- **Chave primária**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Chave estrangeira**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Latitude do local (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Longitude do local (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Ordem hierárquica (crescente a partir de `0`; `0` é o nível superior como país e valores maiores são mais específicos) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Tipo de divisão administrativa (por exemplo `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Nome do lugar nesse nível |

### `Tags`

Definições de marcas usadas na biblioteca. Podem pertencer a uma categoria e ter uma marca pai.

- **Chave primária**: `TagId`
- **Chaves estrangeiras**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Índices**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID da marca (autoincremento) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | `TagCategories.TagCategoryId` atribuído. `NULL` se sem categoria |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | `Tags.TagId` da marca pai. `NULL` para marcas de nível superior |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nome da marca. Único sem diferenciar maiúsculas e minúsculas |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Pronúncia para pesquisa e preenchimento automático. `NULL` se não configurada |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Descrição da marca (cadeia vazia se não preenchida) |

### `TagAliases`

Aliases e pronúncias associados às marcas.

- **Chave primária**: (`TagId`, `TagAliasId`)
- **Chave estrangeira**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Número de sequência que distingue aliases dentro do mesmo `TagId` (iniciando em `0`) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` correspondente |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Nome do alias |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Pronúncia do alias. `NULL` se não configurada |

### `TagCategories`

Definições de categorias usadas para agrupar marcas.

- **Chave primária**: `TagCategoryId`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID da categoria de marca (autoincremento) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Nome da categoria |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Descrição da categoria (cadeia vazia se não preenchida) |

### `MediaItemTags`

Tabela de associação que representa a relação muitos-para-muitos entre itens de mídia e marcas.

- **Chave primária**: (`MediaItemId`, `TagId`)
- **Chaves estrangeiras**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Índice**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` atribuído |

### `Albums`

Definições de álbuns comuns e álbuns inteligentes.

- **Chave primária**: `AlbumId`
- **Índice**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID do álbum (autoincremento) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Caminho virtual separado por `/` (por exemplo `Viagem/2024/Hokkaido`). Único sem diferenciar maiúsculas e minúsculas |
| `CreatedTime` | `TEXT` | `NOT NULL` | Data de criação do álbum (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Última vez que o álbum foi aberto (UTC; para álbuns recentes) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Condições de pesquisa JSON de um álbum inteligente (formato interno). `NULL` para álbuns comuns |

### `MediaItemAlbums`

Tabela de associação que liga itens de mídia a álbuns comuns. Álbuns inteligentes não têm linhas aqui.

- **Chave primária**: (`MediaItemId`, `AlbumId`)
- **Chaves estrangeiras**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Índice**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Albums.AlbumId` pai |
| `AddedTime` | `TEXT` | `NOT NULL` | Data em que o item foi adicionado ao álbum (UTC) |

### `MediaItemViewHistories`

Registros do histórico de visualização de itens de mídia. Uma linha é adicionada cada vez que um item é aberto.

- **Chave primária**: `MediaItemViewHistoryId`
- **Chave estrangeira**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Índices**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID do histórico de visualização (autoincremento) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | `MediaItems.MediaItemId` aberto |
| `ViewedTime` | `TEXT` | `NOT NULL` | Data e hora da abertura (hora local) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Origem. `1`: visualizador detalhado (inclui tela cheia e apresentação de slides), `2`: aplicativo externo, `3`: visualizador web na LAN |

### `CustomProperties`

Definições de propriedades personalizadas criadas pelo usuário.

- **Chave primária**: `CustomPropertyId`
- **Índice**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID da propriedade personalizada (autoincremento) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nome da propriedade. Único sem diferenciar maiúsculas e minúsculas |
| `ValueType` | `INTEGER` | `NOT NULL` | Tipo de valor. `0`: Texto, `1`: Número, `2`: Data, `3`: Sim/Não, `4`: Opção |
| `IsArray` | `INTEGER` | `NOT NULL` | Se vários valores são permitidos por arquivo (`0`: valor único, `1`: vários valores) |
| `MinValue` | `REAL` | `NULL` | Valor numérico mínimo permitido. `NULL` se ilimitado ou não numérico |
| `MaxValue` | `REAL` | `NULL` | Valor numérico máximo permitido. `NULL` se ilimitado ou não numérico |
| `SortOrder` | `INTEGER` | `NOT NULL` | Ordem de exibição (valores menores aparecem acima) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Tipos de mídia que exibem campo de entrada mesmo sem valor (soma de bits: `0`: nenhum, `1`: imagem, `2`: vídeo, `4`: PDF, `8`: arquivo compactado, `16`: grupo de pastas) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Tipos de mídia em que não é possível inserir valores (mesmos bits de `InputMediaTypes`; `0` significa disponível para todos os tipos) |

### `CustomPropertyChoices`

Opções para propriedades personalizadas do tipo opção (`ValueType = 4`).

- **Chave primária**: `CustomPropertyChoiceId`
- **Chave estrangeira**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Índice**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID da opção (autoincremento) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` pai |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Nome da opção. Único sem diferenciar maiúsculas e minúsculas dentro do mesmo `CustomPropertyId` |
| `SortOrder` | `INTEGER` | `NOT NULL` | Ordem de exibição das opções (valores menores aparecem acima) |

### `MediaItemCustomProperties`

Valores de propriedades personalizadas inseridos nos itens de mídia. Arquivos sem valor não têm linhas aqui.

- **Chave primária**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Chaves estrangeiras**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Índices**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` correspondente |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` correspondente |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Sequência para vários valores no mesmo arquivo e propriedade (podem surgir lacunas ao excluir opções) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Valor para os tipos Texto e Data (datas no formato `yyyy-MM-dd`). `NULL` para outros tipos |
| `NumberValue` | `REAL` | `NULL` | Valor para os tipos Número e Sim/Não (`1` e `0` para Sim/Não). `NULL` para outros tipos |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | `CustomPropertyChoices.CustomPropertyChoiceId` selecionado para o tipo Opção. `NULL` para outros tipos |

### `DbVersions`

Armazena a versão do esquema do banco de dados (normalmente uma única linha com `Id = 1`).

- **Chave primária**: `Id`

| Coluna | Tipo | Restrições | Descrição |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID do registro (usa o valor fixo `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Número da versão atual do banco de dados (mais recente: `20`) |

## Colunas salvas como JSON

| Coluna | Conteúdo |
| --- | --- |
| `MediaItems.Metadata` | Metadados lidos do arquivo, no formato `{"Entries":[{"Key":"…","Value":"…"}]}`. Todos os valores são cadeias de texto. São regravados quando você os lê de novo com **Atualizar somente os metadados** |
| `MediaItems.AdditionalInfo` | Não é usada no momento |
| `Albums.SmartSearchConditionJson` | Condições de pesquisa de um álbum inteligente. `NULL` indica um álbum comum. O formato é interno do MediaDeck e pode mudar entre versões, então não o edite. Álbuns inteligentes não têm linhas em `MediaItemAlbums`; seus arquivos são reunidos pelas condições de pesquisa |

## Formato dos valores

- As cadeias de texto são comparadas sem diferenciar maiúsculas e minúsculas (agrupamento `NOCASE`). O mesmo vale para a unicidade dos nomes de marcas, caminhos de arquivo, caminhos de álbum, nomes de propriedades personalizadas e nomes de opção.
- Datas e horas são cadeias no formato `2026-12-21 13:45:00.1234567`.
- Os registros de data e hora em `MediaItems` e `MediaItemViewHistories.ViewedTime` são salvos em hora local, enquanto `Albums.CreatedTime`, `Albums.LastAccessedTime` e `MediaItemAlbums.AddedTime` são salvos em UTC.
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
