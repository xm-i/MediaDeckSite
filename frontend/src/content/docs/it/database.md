---
title: Struttura del database
description: Diagramma ER e definizioni delle tabelle (tutte le tabelle, colonne, vincoli e indici) del database SQLite in cui MediaDeck salva la raccolta, e a cosa fare attenzione quando lo si consulta o modifica direttamente con altri strumenti.
---

# Struttura del database

MediaDeck salva le informazioni della raccolta, come i file registrati, i tag, gli album e le posizioni, in un unico database SQLite. Questa pagina è un riferimento per gli utenti esperti che vogliono consultare o modificare il database direttamente con uno strumento SQLite esterno.

::: note
La modifica diretta del database non è supportata e avviene interamente a proprio rischio. Se l'integrità viene compromessa, MediaDeck potrebbe non avviarsi più oppure si potrebbero perdere informazioni della raccolta. Se si vuole solo consultarne il contenuto, è più sicuro aprire una copia del file.
:::

## Dove si trova il database

Il database è il file `pix.db` nella cartella dati. Per aprire la cartella dati, selezionare **Apri cartella dati** in Impostazioni sotto **Ambiente** &gt; **Dati** (per usare un altro percorso, vedere [Impostazioni](/docs/settings)).

Nella stessa cartella si trovano anche questi file.

| File | Contenuto |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | File temporanei con le modifiche in fase di scrittura (modalità WAL). Vanno sempre trattati come un unico insieme con `pix.db` |
| `pix.db.bak-v<versione>-<data>` | Backup del database. Oltre al backup creato automaticamente prima che un aggiornamento modifichi la struttura, sono presenti backup con suffisso `-manual` (creati dalla finestra Manutenzione) e `-restore` (creati automaticamente prima di un ripristino) |

## Prima di modificare

Se occorre solo creare o ripristinare backup, è possibile farlo direttamente nell'app da **Menu** &gt; **Manutenzione** ([Strumenti](/docs/tools)). Per la modifica diretta con uno strumento esterno, seguire i passaggi riportati di seguito.

1. Chiudere MediaDeck e verificare in Gestione attività che non resti in esecuzione alcun `MediaDeck.exe`. Modificare il database con MediaDeck aperto può entrare in conflitto con le sue scritture, facendo perdere modifiche o danneggiando il database.
2. Eseguire il backup di `pix.db` copiandolo altrove, insieme a `pix.db-wal` e `pix.db-shm` se presenti.
3. Non eliminare solo `pix.db-wal` e `pix.db-shm` e non spostare solo `pix.db`. Il file `-wal` può contenere modifiche non ancora riscritte in `pix.db`. Di norma vengono riscritte e i file rimossi quando si chiude MediaDeck.
4. Dopo aver aperto il database in uno strumento esterno, eseguire prima di tutto `PRAGMA foreign_keys = ON;`. Per impostazione predefinita SQLite non applica le chiavi esterne né le eliminazioni collegate, quindi non si comporterebbe come MediaDeck e lascerebbe righe in altre tabelle.

## Diagramma ER

::: diagram db-schema
alt: Diagramma ER del database di MediaDeck. Al centro c'è MediaItems, collegato alle informazioni aggiuntive per tipo (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), alle posizioni (Positions, PositionAddresses), ai tag (Tags, TagAliases, TagCategories, MediaItemTags), agli album (Albums, MediaItemAlbums), alla cronologia di visualizzazione (MediaItemViewHistories) e alle proprietà personalizzate (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions è a parte.
caption: Tabelle e relazioni della versione {version} del database. Fare clic sul diagramma per aprirlo a grandezza reale. PK è una chiave primaria, FK una chiave esterna e UK una colonna univoca. Le linee tratteggiate sono relazioni in cui l'elemento padre è facoltativo (può essere NULL).
:::

Il diagramma ER mostra solo le colonne principali. Per tutte le colonne, i vincoli e gli indici, vedere le definizioni delle tabelle qui sotto.

## Elenco delle tabelle

| Tabella | Chiave primaria | Scopo |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Informazioni di base per ogni file registrato nella raccolta |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Informazioni aggiuntive per le immagini (al momento non usata) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Durata, rotazione, posizione della miniatura e posizione di ripresa dei video |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Numero di pagina usato per la miniatura del PDF |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Nome della voce usata per la miniatura dell'archivio |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Percorso relativo dell'elemento usato per la miniatura del gruppo di cartelle |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Coppie latitudine/longitudine e nomi visualizzati da geocodifica inversa |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Gerarchia dell'indirizzo di una posizione (paese, regione, città ecc.) |
| [`Tags`](#tags) | `TagId` | Definizioni dei tag (categoria, tag padre, nome, pronuncia, descrizione) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Alias dei tag e relativa pronuncia |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Categorie usate per organizzare i tag |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Tabella di collegamento tra file e tag |
| [`Albums`](#albums) | `AlbumId` | Definizioni degli album normali e intelligenti |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Tabella di collegamento tra file e album normali |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | Cronologia dei file aperti |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Definizioni delle proprietà personalizzate |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Scelte per le proprietà personalizzate di tipo Scelta |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | Valori delle proprietà personalizzate impostati sui file |
| [`DbVersions`](#dbversions) | `Id` | Versione dello schema del database (una sola riga) |

## Definizioni delle tabelle

Notazione usata nelle definizioni delle tabelle:

- Tipo: classe di memorizzazione SQLite (`INTEGER` / `TEXT` / `REAL`)
- Vincoli: `PK` (chiave primaria), `FK` (chiave esterna), `UK` (indice univoco su singola colonna), `NOT NULL`, `NULL` (ammette NULL), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (confronto senza distinzione tra maiuscole e minuscole)

### `MediaItems`

Tabella centrale con le informazioni di base per ogni file (o gruppo di cartelle) registrato nella raccolta.

- **Chiave primaria**: `MediaItemId`
- **Chiave esterna**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Indici**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID dell'elemento multimediale (autoincrementale) |
| `MediaType` | `INTEGER` | `NOT NULL` | Tipo di file. `0`: immagine, `1`: video, `2`: PDF, `3`: archivio, `4`: gruppo di cartelle, `99`: sconosciuto |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Percorso completo della cartella padre |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Percorso completo del file (o cartella per un gruppo di cartelle). Univoco senza distinzione tra maiuscole e minuscole |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Percorso relativo dell'immagine della miniatura (rispetto a `thumbs/<dimensione>/` nella cartella dati). `NULL` se non creata |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Dimensione in pixel dell'ultima miniatura normale creata (`0` se assente) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Dimensione in pixel dell'ultima miniatura grande creata (in `thumbs/large/<dimensione>/`). `NULL` se non creata |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Percorso relativo della copia dell'immagine originale scelta come miniatura (rispetto a `thumbnail-sources` nella cartella dati). `NULL` se non impostata o non conservata |
| `Latitude` | `REAL` | `NULL`, `FK` | Latitudine (gradi). Abbinata a `Longitude` per fare riferimento a `Positions`. `NULL` se nessuna posizione |
| `Longitude` | `REAL` | `NULL`, `FK` | Longitudine (gradi). Abbinata a `Latitude` per fare riferimento a `Positions`. `NULL` se nessuna posizione |
| `Altitude` | `REAL` | `NULL` | Altitudine (metri). `NULL` se non disponibile |
| `FileSize` | `INTEGER` | `NOT NULL` | Dimensione del file in byte (`0` per i gruppi di cartelle) |
| `Rate` | `INTEGER` | `NOT NULL` | Classificazione. `-1` se non valutato, `1`–`5` se valutato |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Se è tra i preferiti (`0`: no, `1`: sì) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Numero di utilizzi (totale cumulativo di aperture ecc.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Testo della descrizione (stringa vuota se non impostata) |
| `Width` | `INTEGER` | `NOT NULL` | Larghezza in pixel (`0` se non disponibile) |
| `Height` | `INTEGER` | `NOT NULL` | Altezza in pixel (`0` se non disponibile) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Hash parziale per rilevare duplicati (SHA-256 del primo 1 MB in esadecimale maiuscolo). `NULL` se non calcolato |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Data e ora del calcolo di `PreHash` (ora locale). `NULL` se non calcolato o in attesa |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | Hash SHA-256 dell'intero file (esadecimale maiuscolo). Calcolato solo in caso di collisione di `PreHash`; altrimenti `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Data e ora del calcolo di `FullHash` (ora locale). `NULL` se non calcolato |
| `CreationTime` | `TEXT` | `NOT NULL` | Data di creazione nel file system (ora locale) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | Data di modifica nel file system (ora locale) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | Data di ultimo accesso nel file system (ora locale) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Data e ora di registrazione nella raccolta (ora locale) |
| `LastViewedTime` | `TEXT` | `NULL` | Data e ora dell'ultima apertura in MediaDeck (ora locale). `NULL` se mai aperto |
| `TakenTime` | `TEXT` | `NULL` | Data di scatto (EXIF per le immagini, data di creazione del contenitore per i video; ora locale). `NULL` se non disponibile |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Produttore della fotocamera estratto dai metadati. `NULL` se non disponibile |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Modello della fotocamera estratto dai metadati. `NULL` se non disponibile |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Modello dell'obiettivo estratto dai metadati. `NULL` se non disponibile |
| `IsExists` | `INTEGER` | `NOT NULL` | Se il file (o la cartella) esiste sul disco (`0`: assente, `1`: presente) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Indicatore di file non valido (`0` / `1`). Al momento non usato (sempre `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Se la miniatura è stata generata automaticamente con il metodo predefinito (`0`: manuale, `1`: automatica) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Se il file è dentro un gruppo di cartelle (`0`: no, `1`: sì). Usato per nasconderlo dall'elenco normale |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Se il contenuto è solo nel cloud e non è scaricato su questo PC (`0`: no, `1`: sì) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Stato di lettura del file. `0`: normale, `1`: errore di lettura, `2`: non ancora letto (file solo nel cloud registrato senza scaricarlo) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Messaggio di errore quando lettura o download falliscono. `NULL` altrimenti |
| `AdditionalInfo` | `TEXT` | `NULL` | Colonna JSON riservata per future estensioni. Al momento non usata |
| `Metadata` | `TEXT` | `NULL` | Metadati JSON letti dal file (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Informazioni aggiuntive per i file immagine (uno a uno con `MediaItems`). Attualmente non vengono create righe (riservata per uso futuro o compatibilità).

- **Chiave primaria**: `MediaItemId`
- **Chiave esterna**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `Orientation` | `INTEGER` | `NULL` | Orientamento dell'immagine. Al momento non usato |

### `VideoFiles`

Informazioni aggiuntive per i file video (uno a uno con `MediaItems`).

- **Chiave primaria**: `MediaItemId`
- **Chiave esterna**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `Duration` | `REAL` | `NULL` | Durata del video in secondi. `NULL` se non disponibile |
| `Rotation` | `INTEGER` | `NULL` | Angolo di rotazione del video in gradi. `NULL` se assente nei metadati |
| `ThumbnailTime` | `REAL` | `NULL` | Posizione di riproduzione (secondi) del fotogramma usato come miniatura. `NULL` con immagine personalizzata o registrazione precedente |
| `ResumeTime` | `REAL` | `NULL` | Posizione (secondi) in cui la riproduzione è stata interrotta nel lettore integrato. `NULL` se mai riprodotto, breve o quasi terminato |

### `PdfFiles`

Informazioni aggiuntive per i file PDF (uno a uno con `MediaItems`).

- **Chiave primaria**: `MediaItemId`
- **Chiave esterna**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `ThumbnailPage` | `INTEGER` | `NULL` | Numero di pagina usato per la miniatura (a partire da `1`). `NULL` con immagine personalizzata o registrazione precedente |

### `ArchiveFiles`

Informazioni aggiuntive per gli archivi (uno a uno con `MediaItems`).

- **Chiave primaria**: `MediaItemId`
- **Chiave esterna**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Nome della voce dell'immagine nell'archivio usata per la miniatura. `NULL` con immagine personalizzata o registrazione precedente |

### `FolderGroupFiles`

Informazioni aggiuntive per i gruppi di cartelle (uno a uno con `MediaItems`).

- **Chiave primaria**: `MediaItemId`
- **Chiave esterna**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Percorso relativo (dalla cartella del gruppo) dell'elemento usato per la miniatura. `NULL` con immagine personalizzata o registrazione precedente |

### `Positions`

Posizioni identificate da coppie latitudine/longitudine e relativo nome visualizzato ottenuto tramite geocodifica inversa.

- **Chiave primaria**: (`Latitude`, `Longitude`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Latitudine (gradi) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Longitudine (gradi) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Nome visualizzato della posizione. `NULL` se non ancora cercata o nessuna corrispondenza |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Se i dati dell'indirizzo sono stati recuperati (`0`: no, `1`: sì) |

### `PositionAddresses`

Gerarchia dell'indirizzo (paese, regione, città ecc.) di una posizione. Le posizioni non cercate non hanno righe.

- **Chiave primaria**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Chiave esterna**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Latitudine della posizione (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Longitudine della posizione (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Ordine gerarchico (crescente da `0`; `0` è il livello superiore come il paese, valori più alti sono più dettagliati) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Tipo di suddivisione amministrativa (ad esempio `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Nome del luogo a quel livello |

### `Tags`

Definizioni dei tag usati nella raccolta. Possono appartenere a una categoria e avere un tag padre.

- **Chiave primaria**: `TagId`
- **Chiavi esterne**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Indici**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID del tag (autoincrementale) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | `TagCategories.TagCategoryId` assegnato. `NULL` se senza categoria |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | `Tags.TagId` del tag padre. `NULL` per i tag di primo livello |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nome del tag. Univoco senza distinzione tra maiuscole e minuscole |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Pronuncia per ricerca e completamento automatico. `NULL` se non impostata |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Descrizione del tag (stringa vuota se non impostata) |

### `TagAliases`

Alias e pronunce associati ai tag.

- **Chiave primaria**: (`TagId`, `TagAliasId`)
- **Chiave esterna**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Numero sequenziale che distingue gli alias nello stesso `TagId` (a partire da `0`) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` corrispondente |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Nome dell'alias |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Pronuncia dell'alias. `NULL` se non impostata |

### `TagCategories`

Definizioni delle categorie usate per raggruppare i tag.

- **Chiave primaria**: `TagCategoryId`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID della categoria di tag (autoincrementale) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Nome della categoria |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Descrizione della categoria (stringa vuota se non impostata) |

### `MediaItemTags`

Tabella di collegamento che rappresenta la relazione molti-a-molti tra elementi multimediali e tag.

- **Chiave primaria**: (`MediaItemId`, `TagId`)
- **Chiavi esterne**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Indice**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Tags.TagId` assegnato |

### `Albums`

Definizioni degli album normali e degli album intelligenti.

- **Chiave primaria**: `AlbumId`
- **Indice**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID dell'album (autoincrementale) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Percorso virtuale separato da `/` (ad esempio `Viaggio/2024/Hokkaido`). Univoco senza distinzione tra maiuscole e minuscole |
| `CreatedTime` | `TEXT` | `NOT NULL` | Data di creazione dell'album (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Ultima apertura dell'album (UTC; per gli album recenti) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Condizioni di ricerca JSON di un album intelligente (formato interno). `NULL` per gli album normali |

### `MediaItemAlbums`

Tabella di collegamento tra elementi multimediali e album normali. Gli album intelligenti non hanno righe qui.

- **Chiave primaria**: (`MediaItemId`, `AlbumId`)
- **Chiavi esterne**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Indice**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `Albums.AlbumId` padre |
| `AddedTime` | `TEXT` | `NOT NULL` | Data di aggiunta all'album (UTC) |

### `MediaItemViewHistories`

Voci della cronologia di visualizzazione degli elementi multimediali. Viene aggiunta una riga a ogni apertura.

- **Chiave primaria**: `MediaItemViewHistoryId`
- **Chiave esterna**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Indici**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID della cronologia di visualizzazione (autoincrementale) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | `MediaItems.MediaItemId` aperto |
| `ViewedTime` | `TEXT` | `NOT NULL` | Data e ora di apertura (ora locale) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Origine. `1`: visualizzatore dettagliato (inclusi schermo intero e presentazione), `2`: app esterna, `3`: visualizzatore web LAN |

### `CustomProperties`

Definizioni delle proprietà personalizzate create dall'utente.

- **Chiave primaria**: `CustomPropertyId`
- **Indice**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID della proprietà personalizzata (autoincrementale) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Nome della proprietà. Univoco senza distinzione tra maiuscole e minuscole |
| `ValueType` | `INTEGER` | `NOT NULL` | Tipo di valore. `0`: Testo, `1`: Numero, `2`: Data, `3`: Sì/No, `4`: Scelta |
| `IsArray` | `INTEGER` | `NOT NULL` | Se sono consentiti più valori per file (`0`: valore singolo, `1`: più valori) |
| `MinValue` | `REAL` | `NULL` | Valore numerico minimo consentito. `NULL` se illimitato o tipo non numerico |
| `MaxValue` | `REAL` | `NULL` | Valore numerico massimo consentito. `NULL` se illimitato o tipo non numerico |
| `SortOrder` | `INTEGER` | `NOT NULL` | Ordine di visualizzazione (valori minori in alto) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Tipi di file che mostrano un campo di immissione anche senza valore (somma di bit: `0`: nessuno, `1`: immagine, `2`: video, `4`: PDF, `8`: archivio, `16`: gruppo di cartelle) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Tipi di file in cui non è possibile immettere valori (stessi bit di `InputMediaTypes`; `0` significa disponibile per tutti i tipi) |

### `CustomPropertyChoices`

Scelte per le proprietà personalizzate di tipo Scelta (`ValueType = 4`).

- **Chiave primaria**: `CustomPropertyChoiceId`
- **Chiave esterna**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Indice**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID della scelta (autoincrementale) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` padre |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Nome della scelta. Univoco senza distinzione tra maiuscole e minuscole nello stesso `CustomPropertyId` |
| `SortOrder` | `INTEGER` | `NOT NULL` | Ordine di visualizzazione delle scelte (valori minori in alto) |

### `MediaItemCustomProperties`

Valori delle proprietà personalizzate impostati sugli elementi multimediali. I file senza valori non hanno righe qui.

- **Chiave primaria**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Chiavi esterne**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Indici**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `MediaItems.MediaItemId` corrispondente |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | `CustomProperties.CustomPropertyId` corrispondente |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Numero sequenziale per più valori dello stesso file e proprietà (possono esserci vuoti dopo l'eliminazione di scelte) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Valore per i tipi Testo e Data (date nel formato `yyyy-MM-dd`). `NULL` per altri tipi |
| `NumberValue` | `REAL` | `NULL` | Valore per i tipi Numero e Sì/No (`1` e `0` per Sì/No). `NULL` per altri tipi |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | `CustomPropertyChoices.CustomPropertyChoiceId` selezionato per il tipo Scelta. `NULL` per altri tipi |

### `DbVersions`

Memorizza la versione dello schema del database (di norma una sola riga con `Id = 1`).

- **Chiave primaria**: `Id`

| Colonna | Tipo | Vincoli | Descrizione |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID del record (usa il valore fisso `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Numero di versione attuale del database (più recente: `20`) |

## Colonne salvate come JSON

| Colonna | Contenuto |
| --- | --- |
| `MediaItems.Metadata` | Metadati letti dal file, nella forma `{"Entries":[{"Key":"…","Value":"…"}]}`. Tutti i valori sono stringhe. Vengono riscritti quando si rileggono con **Aggiorna solo i metadati** |
| `MediaItems.AdditionalInfo` | Al momento non utilizzata |
| `Albums.SmartSearchConditionJson` | Condizioni di ricerca di un album intelligente. `NULL` indica un album normale. Il formato è interno a MediaDeck e può cambiare tra le versioni, quindi non modificarlo. Gli album intelligenti non hanno righe in `MediaItemAlbums`: i loro file vengono raccolti tramite le condizioni di ricerca |

## Formato dei valori

- Le stringhe vengono confrontate senza distinzione tra maiuscole e minuscole (regola di confronto `NOCASE`). Lo stesso vale per l'univocità dei nomi dei tag, dei percorsi dei file, dei percorsi degli album, dei nomi delle proprietà personalizzate e dei nomi delle scelte.
- Date e ore sono stringhe nella forma `2026-12-21 13:45:00.1234567`.
- I timestamp in `MediaItems` e `MediaItemViewHistories.ViewedTime` sono salvati in ora locale, mentre `Albums.CreatedTime`, `Albums.LastAccessedTime` e `MediaItemAlbums.AddedTime` sono salvati in UTC.
- I valori booleani sono 0 e 1.

## Mantenere coerenti i dati

- Quando possibile, eliminare file e tag da MediaDeck. Se si elimina una riga di `MediaItems` con le chiavi esterne attive, vengono eliminati anche i collegamenti a tag, album, proprietà personalizzate e cronologia di visualizzazione e le righe per tipo, ma le immagini delle miniature in `thumbs` e le immagini originali in `thumbnail-sources` restano.
- Non modificare `Version` in `DbVersions`. MediaDeck legge questo valore a ogni avvio per decidere se aggiornare la struttura del database.
- Al termine delle modifiche, verificare che `PRAGMA integrity_check;` restituisca `ok` e che `PRAGMA foreign_key_check;` non restituisca nulla.
- Se MediaDeck non si avvia più, lasciarlo chiuso, eliminare `pix.db`, `pix.db-wal` e `pix.db-shm` dalla cartella dati e rimettere i file del backup. I dettagli degli errori di avvio vengono registrati in `log` nella cartella dati.

## Aggiornamenti di MediaDeck e versione del database

Un aggiornamento di MediaDeck può aggiungere tabelle o colonne. In questo caso, all'avvio MediaDeck crea prima un backup della vecchia struttura (`pix.db.bak-v<versione>-<data>`) e poi aggiorna la struttura. La versione attuale si può verificare con `SELECT Version FROM DbVersions;`. Per proteggere i dati, un database aggiornato da un MediaDeck più recente non può essere aperto da un MediaDeck più vecchio.

| Versione | Modifica |
| --- | --- |
| 2 | Aggiunti a `MediaItems` indici per la ricerca per cartella e hash |
| 3 | Aggiunta a `MediaItems` la dimensione della miniatura grande (`LargeThumbnailSize`) |
| 4 | Uniti i nomi dei tag duplicati e resi univoci i nomi in `Tags` |
| 5 | Aggiunte a `MediaItems` colonne con le informazioni di scatto (come `TakenTime`) |
| 6 | Aggiunto a `Tags` il tag padre (`ParentTagId`) |
| 7 | Aggiunte ad `Albums` le condizioni di ricerca degli album intelligenti (`SmartSearchConditionJson`) |
| 8 | Aggiunto a `MediaItems` lo stato di lettura del file (`HealthStatus`, `ErrorMessage`) |
| 9 | Aggiunta a `VideoFiles` la posizione di riproduzione della miniatura (`ThumbnailTime`) |
| 10 | Aggiunte `PdfFiles` e `ArchiveFiles` |
| 11 | Aggiunta `FolderGroupFiles` |
| 12 | Aggiunta a `VideoFiles` la posizione in cui la riproduzione è stata interrotta (`ResumeTime`) |
| 13 | Aggiunta la data di ultima visualizzazione (`LastViewedTime`) a `MediaItems` e aggiunta la tabella della cronologia di visualizzazione (`MediaItemViewHistories`) |
| 14 | Aggiunto il preferito (`IsFavorite`) a `MediaItems` |
| 15 | Aggiunte le tabelle delle proprietà personalizzate (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) |
| 16 | Rimossi `PositionNameDetails` e le colonne `BoundingBox*` da `Positions`, e modificata la chiave primaria di `PositionAddresses` per usare `SequenceNumber` |
| 17 | Aggiunto `InputMediaTypes` a `CustomProperties` per i tipi di file che mostrano un campo di immissione anche senza valore |
| 18 | Aggiunto a `MediaItems` il percorso relativo dell'immagine originale scelta come miniatura (`ThumbnailSourceFileName`) |
| 19 | Aggiunto `UnavailableMediaTypes` a `CustomProperties` per i tipi di file in cui non è possibile immettere valori |
| 20 | Aggiunto a `MediaItems` lo stato solo nel cloud (`IsCloudOnly`) |

Un database aggiornato da una versione precedente può differire leggermente da uno appena creato nei dettagli di vincoli e indici. Le definizioni esatte si possono verificare con `SELECT sql FROM sqlite_master;`.
