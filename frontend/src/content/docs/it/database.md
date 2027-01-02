---
title: Struttura del database
description: Tabelle e diagramma ER del database SQLite in cui MediaDeck salva la raccolta, e a cosa fare attenzione quando lo si consulta o modifica direttamente con altri strumenti.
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

## Tabelle

| Tabella | Contenuto |
| --- | --- |
| `MediaItems` | Una riga per ogni file registrato nella raccolta: percorso, dimensione, risoluzione, date, classificazione, preferito, descrizione, hash, posizione e altro |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | Informazioni aggiuntive per tipo (uno a uno con `MediaItems`, ad esempio la posizione di riproduzione, la pagina o il file interno usato per la miniatura, e la posizione in cui la riproduzione del video è stata interrotta) |
| `Positions` | Posizioni (una coppia di latitudine e longitudine) e il relativo nome visualizzato |
| `PositionAddresses` | Gerarchia dell'indirizzo di una posizione (paese, regione/provincia, città e così via; le posizioni non ancora cercate non hanno righe) |
| `Tags` | Tag (nome, pronuncia, descrizione, categoria, tag padre) |
| `TagAliases` | Alias dei tag e relativa pronuncia |
| `TagCategories` | Categorie dei tag |
| `MediaItemTags` | Quali tag sono assegnati a quali file |
| `Albums` | Album (percorso, data di creazione e condizioni di ricerca degli album intelligenti) |
| `MediaItemAlbums` | Quali file sono in quali album (con la data di aggiunta) |
| `MediaItemViewHistories` | Cronologia di visualizzazione (data `ViewedTime` e origine `ViewSource`) |
| `CustomProperties` | Definizioni delle proprietà personalizzate (nome, tipo di valore, possibilità di inserire più valori, intervallo numerico, tipi di file di destinazione per visualizzazione e disponibilità e altro) |
| `CustomPropertyChoices` | Scelte per le proprietà personalizzate di tipo Scelta |
| `MediaItemCustomProperties` | Valori delle proprietà personalizzate impostati sui file (i file senza valore non hanno righe) |
| `DbVersions` | La versione del database (una sola riga) |

Le colonne principali di `MediaItems` sono le seguenti.

| Colonna | Contenuto |
| --- | --- |
| `MediaType` | Tipo. 0: immagine, 1: video, 2: PDF, 3: archivio, 4: gruppo di cartelle, 99: sconosciuto |
| `FilePath` / `DirectoryPath` | Percorso completo del file e cartella padre. `FilePath` è univoco senza distinzione tra maiuscole e minuscole |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | Classificazione, preferito (0 / 1), numero di utilizzi e descrizione |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | Data di scatto, di creazione, di modifica, di registrazione e di ultima visualizzazione |
| `Latitude` / `Longitude` | Posizione. Rimanda a una riga di `Positions`. NULL se non c'è una posizione |
| `IsExists` / `IsCloudOnly` | Se il file viene trovato (0 / 1) e se il suo contenuto è solo nel cloud e non è scaricato su questo PC (0 / 1) |
| `HealthStatus` / `ErrorMessage` | Se il file è stato letto (0: normale, 1: errore di lettura, 2: non ancora letto) e i dettagli dell'errore |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | Dove si trova l'immagine della miniatura (percorso relativo a `thumbs` nella cartella dati) e dove si trova l'immagine originale scelta come miniatura (percorso relativo a `thumbnail-sources` nella cartella dati; NULL se non è stata impostata o conservata) |

In `Tags`, `ParentTagId` è il `TagId` del tag padre, oppure NULL per un tag di primo livello.

In `CustomProperties`, `ValueType` è il tipo di valore (0: Testo, 1: Numero, 2: Data, 3: Sì/No, 4: Scelta), mentre `InputMediaTypes` e `UnavailableMediaTypes` memorizzano i tipi di file di destinazione come combinazione di bit (1: immagine, 2: video, 4: PDF, 8: archivio, 16: gruppo di cartelle). In `MediaItemCustomProperties`, testo e date (`yyyy-MM-dd`) sono salvati in `Value`, numeri e Sì/No (0 / 1) in `NumberValue`, e le scelte in `CustomPropertyChoiceId`.

## Colonne salvate come JSON

| Colonna | Contenuto |
| --- | --- |
| `MediaItems.Metadata` | Metadati letti dal file, nella forma `{"Entries":[{"Key":"…","Value":"…"}]}`. Tutti i valori sono stringhe. Vengono riscritti quando si rileggono con **Aggiorna solo i metadati** |
| `MediaItems.AdditionalInfo` | Al momento non utilizzata |
| `Albums.SmartSearchConditionJson` | Condizioni di ricerca di un album intelligente. NULL indica un album normale. Il formato è interno a MediaDeck e può cambiare tra le versioni, quindi non modificarlo. Gli album intelligenti non hanno righe in `MediaItemAlbums`: i loro file vengono raccolti tramite le condizioni di ricerca |

## Formato dei valori

- Le stringhe vengono confrontate senza distinzione tra maiuscole e minuscole (regola di confronto `NOCASE`). Lo stesso vale per l'univocità dei nomi dei tag, dei percorsi dei file, dei percorsi degli album, dei nomi delle proprietà personalizzate e dei nomi delle scelte.
- Date e ore sono stringhe nella forma `2026-12-21 13:45:00.1234567`.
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
