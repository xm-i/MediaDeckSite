---
title: Ricerca
description: 'Token della barra di ricerca, righe OR ed esclusioni, condizioni prop. e meta., e cronologia delle ricerche.'
---

# Ricerca

Digitando nella barra di ricerca compaiono suggerimenti. Ogni condizione scelta diventa un token combinabile con altri. Premere <kbd>Ctrl</kbd>+<kbd>F</kbd> per spostarsi subito nella barra di ricerca.

## Tipi di condizioni

| Tipo                         | Descrizione                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Parola chiave**            | File il cui percorso contiene il testo inserito. Confermando senza scegliere un suggerimento si crea una parola chiave; più parole si separano con `,`  |
| **Tag**                      | Suggeriti per nome, pronuncia o alias. Scegliendo un tag padre vengono inclusi anche i file con i tag figli                                             |
| **Cartella** / **Album**     | Suggeriti per nome di cartella o album                                                                                                                  |
| **Proprietà** (`prop.`)      | Confronti su risoluzione, dimensioni file, classificazione, date e altro. Vedere la tabella seguente                                                    |
| **Metadati** (`meta.`)       | Ricerca per chiave e valore nei metadati EXIF e simili. Lasciando vuota la chiave si cerca in tutte; poiché analizza ogni file può richiedere tempo     |
| **Area della mappa**         | Aggiunta con **Mostra quest'area in elenco** dalla mappa ([Mappa](/docs/map))                                                                           |

## AND e OR

- Le condizioni presenti sulla stessa riga devono essere tutte soddisfatte (AND).
- Aggiungendo una riga con **+ OR**, vengono mostrati i file che soddisfano almeno una riga (OR). Le righe vuote spariscono automaticamente.
- La cartella o l'album selezionati nel riquadro sinistro e i filtri attivi si applicano a tutte le righe.

Esempio: una riga con il tag “Gatto” e `prop.Rate >= 4`, e una seconda riga con il tag “Cane” → foto di gatti con classificazione almeno 4, oppure qualsiasi foto di cani.

::: figure docs-search-rows
alt: 'Due righe di condizioni nella barra di ricerca: parola chiave bird con classificazione almeno 4 e cartella Mammals'
items:
  - Salva come album intelligente
  - Token (parola chiave e proprietà)
  - '“+ OR” (aggiunge una riga)'
  - Riga aggiunta (token di cartella)
:::

## Escludere condizioni

Fare clic con il pulsante destro del mouse su un token e scegliere **Escludi** per cercare i file che non soddisfano quella condizione. Per le parole chiave si può anche anteporre `-` (ad esempio `-draft`). È possibile escludere parole chiave, tag, proprietà, metadati e aree della mappa.

## Proprietà (`prop.`)

Digitando `prop.` compaiono le proprietà disponibili. Selezionandone una si apre una finestra di dialogo in cui scegliere operatore e valore. Numeri e date usano `>` `>=` `=` `<=` `<`; i testi supportano corrispondenza esatta e “contiene”.

::: figure docs-prop-dialog
alt: Finestra di dialogo per definire una condizione di confronto sulle proprietà
:::

Esempi: `prop.Width >= 3840`, `prop.Rate > 3`, `prop.TagCount = 0` (senza tag)

| Proprietà                  | Descrizione                                                               |
| -------------------------- | ------------------------------------------------------------------------- |
| `Rate`                     | Classificazione                                                           |
| `Width`                    | Larghezza                                                                 |
| `Height`                   | Altezza                                                                   |
| `UsageCount`               | Numero di utilizzi                                                        |
| `TagCount`                 | Numero di tag                                                             |
| `AlbumCount`               | Numero di album                                                           |
| `AspectRatio`              | Proporzioni (larghezza ÷ altezza; maggiore di 1 significa orizzontale)    |
| `FileSize`                 | Dimensioni file (es.: 400MB; 1,5GB)                                       |
| `Duration`                 | Durata (es.: 600, 10:00, 10m, 1h30m)                                      |
| `CreationTime`             | Data creazione                                                            |
| `ModifiedTime`             | Data modifica                                                             |
| `LastAccessTime`           | Data ultimo accesso                                                       |
| `RegisteredTime`           | Data aggiunta                                                             |
| `TakenTime`                | Data acquisizione                                                         |
| `MediaType`                | Tipo di media                                                             |
| `HealthStatus`             | Stato di lettura                                                          |
| `IsExists`                 | Esistenza del file                                                        |
| `IsInvalid`                | File non valido                                                           |
| `IsAutoGeneratedThumbnail` | Miniatura generata automaticamente                                        |
| `IsUnderFolderGroup`       | All'interno di un gruppo di cartelle                                      |
| `Description`              | Descrizione                                                               |
| `DirectoryPath`            | Percorso cartella                                                         |
| `FilePath`                 | Percorso file                                                             |
| `CameraMake`               | Produttore fotocamera                                                     |
| `CameraModel`              | Modello fotocamera                                                        |
| `LensModel`                | Obiettivo                                                                 |

## Salvare una ricerca

Le ricerche frequenti possono essere salvate come [album intelligente](/docs/repository) con il pulsante di salvataggio a sinistra nella barra di ricerca. Combinazioni di ordinamenti e filtri possono essere salvate come preset ([Ordinamento, filtri e raggruppamento](/docs/sort-filter-group)).

## Cronologia

Ogni modifica alla ricerca viene conservata nella cronologia. Usare <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> o i pulsanti indietro/avanti del mouse per navigarla.
