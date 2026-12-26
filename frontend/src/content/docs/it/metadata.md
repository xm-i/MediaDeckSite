---
title: Dettagli e classificazione
description: 'Informazioni mostrate nel riquadro dei dettagli, modifica di classificazione e descrizione, data acquisizione e fotocamera, e gestione degli errori di lettura.'
---

# Dettagli e classificazione

Il riquadro dei dettagli sulla destra mostra le informazioni sui file selezionati e consente di modificare classificazione, descrizione e tag.

## Informazioni visualizzate

::: figure docs-detail-pane
alt: 'Riquadro dei dettagli: informazioni sul file, classificazione, descrizione e tag. A destra, la sezione Metadati espansa'
caption: 'Riquadro dei dettagli (a destra con i metadati espansi)'
items:
  - Classificazione
  - File
  - 'Proprietà (data acquisizione, fotocamera, ecc.)'
  - Metadati
  - Descrizione
  - Tag
:::

| Voce                    | Contenuto                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Classificazione**     | Fare clic per assegnarla                                                                                        |
| **File**                | Nome e percorso del file                                                                                        |
| **Numero di utilizzi**  | Quante volte il file è stato aperto da MediaDeck                                                                |
| **Proprietà**           | Data creazione, modifica, ultimo accesso, aggiunta e acquisizione, fotocamera, obiettivo, dimensioni e risoluzione |
| **Metadati**            | Espandendola mostra EXIF, formato/codec/durata dei video, numero di pagine dei PDF e altro                      |
| **Descrizione**         | Nota libera, ricercabile con `prop.Description`                                                                 |
| **Tag**                 | Vedere [Tag](/docs/tags)                                                                                        |

Le modifiche vengono salvate immediatamente. Selezionando più file si possono modificare insieme classificazione e tag (la descrizione è modificabile solo con un singolo file selezionato). Le informazioni che differiscono vengono mostrate come totale, intervallo o numero di file per valore.

Nella griglia, nell'elenco, nel visualizzatore dettagli (inclusi schermo intero e presentazione) e nel confronto affiancato è possibile classificare rapidamente anche con i tasti numerici (<kbd>1</kbd>–<kbd>5</kbd> per la classificazione, <kbd>0</kbd> per rimuoverla; funziona anche il tastierino numerico). Nella griglia e nell'elenco la classificazione si applica a tutti i file selezionati; nel visualizzatore dettagli solo al file attualmente visualizzato e nel confronto affiancato solo all'immagine attiva. Attivando **Passa al file successivo dopo la classificazione** in Impostazioni sotto **Interfaccia** &gt; **Classificazione**, il visualizzatore dettagli e lo schermo intero avanzano automaticamente dopo la pressione di un tasto numerico (non avanza durante la presentazione).

## Data acquisizione e fotocamera

- La data acquisizione viene letta dai metadati EXIF per le immagini e dalla data di creazione salvata nel file per i video.
- Se il file non contiene questo dato, il campo rimane vuoto (non viene sostituito con le date del file su disco).
- È possibile ordinare, raggruppare e cercare per data acquisizione, fotocamera e obiettivo (ad esempio `prop.TakenTime` o `prop.CameraModel`).

## Aggiornare i metadati

Dopo aver modificato un file, scegliere **Aggiorna solo i metadati** nel menu contestuale per rileggerne le informazioni. Le coordinate impostate manualmente sulla mappa vengono mantenute.

## Errori di lettura

Anche i file danneggiati o gli archivi illeggibili vengono registrati senza miniatura e segnalati da una notifica. Nel riquadro dei dettagli compare **Errore di lettura** con questi pulsanti:

- **Rielabora**: riprova a leggere il file, ad esempio dopo un aggiornamento dell'app con supporto migliorato.
- **Apri cartella**: mostra il file in Esplora file.

È possibile cercare i file con errori di lettura tramite `prop.HealthStatus`.
