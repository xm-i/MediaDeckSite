---
title: Strumenti
description: 'Rilevamento file duplicati, conferma sincronizzazione file, selezione e rigenerazione in blocco delle miniature e statistiche.'
---

# Strumenti

## Rilevamento file duplicati

**Menu** &gt; **Rilevamento file duplicati** trova i file con contenuto identico anche se hanno nomi diversi.

1. Scegliere il **Metodo di confronto**: **1 MB iniziale (veloce)** è più rapido, ma in rari casi potrebbe considerare identici due file diversi; **Intero file (preciso)** garantisce un risultato esatto.
2. Fare clic su **Avvia rilevamento** per visualizzare i gruppi di duplicati e lo spazio recuperabile.
3. Spostare direttamente nel Cestino le copie non necessarie.

Gli hash usati per il confronto vengono calcolati in background; i file il cui hash non è ancora stato calcolato non vengono inclusi.

::: figure docs-duplicates
alt: Finestra Rilevamento file duplicati con gruppi di file identici
:::

## Conferma sincronizzazione file

Quando i file vengono spostati, rinominati, eliminati o aggiunti al di fuori di MediaDeck (ad esempio in Esplora file), nella barra del titolo compare **Modifiche ai file (N)**. Fare clic per aprire **Conferma sincronizzazione file**.

- Usare **Filtro di visualizzazione** per filtrare tra Tutti, Spostati, Eliminati, Rinominati e Aggiunti.
- Per ciascuna voce scegliere **Applica** (aggiorna la raccolta) o **Ignora**. Per agire in blocco sono disponibili **Applica tutte le modifiche visualizzate** e **Ignora tutte le modifiche visualizzate**.
- Applicando spostamenti o ridenominazioni, tag e classificazioni vengono mantenuti.

::: figure docs-file-sync
alt: 'Finestra Conferma sincronizzazione file con l''elenco di file aggiunti, spostati e rinominati'
:::

## Selezione miniatura

Facendo clic con il pulsante destro del mouse su un singolo file e scegliendo **Rigenera miniatura...** si apre **Selezione miniatura**.

- Video: raggiungere il fotogramma desiderato e fare clic su **Rigenera** (<kbd>,</kbd> <kbd>.</kbd> per 1 fotogramma, <kbd>Maiusc</kbd>+<kbd>←</kbd> / <kbd>→</kbd> per 1 secondo)
- PDF: specificare il numero di pagina
- Archivi compressi: scegliere un'immagine contenuta nell'archivio
- Gruppi di cartelle: scegliere un elemento contenuto nella cartella
- Per qualsiasi tipo di file, **Sfoglia un'altra immagine...** consente di usare un'immagine personalizzata

Dopo aver verificato la nuova miniatura, fare clic su **Salva**.

::: figure docs-thumbnail-picker
alt: Finestra Selezione miniatura con anteprima video e confronto tra miniatura corrente e nuova
:::

## Rigenerazione in blocco delle miniature

Selezionando più file e scegliendo **Rigenera miniatura...** si apre **Rigenerazione in blocco delle miniature**.

- Consente di definire come generare le miniature per ogni tipo di media (posizione del video, pagina del PDF, ecc.).
- **Ricrea nello stesso modo delle miniature attuali**: riutilizza lo stesso fotogramma, pagina o immagine della miniatura esistente (utile dopo aver cambiato le dimensioni).
- **Riprova anche i file con errori di lettura**: riprova anche i file che in precedenza non erano stati letti correttamente.

::: figure docs-bulk-thumbnail-picker
alt: 'Finestra Rigenerazione in blocco delle miniature: file da elaborare a sinistra e impostazioni per tipo di media a destra'
:::

## Statistiche

**Menu** &gt; **Statistiche** offre una panoramica dettagliata della raccolta.

- **Stato di organizzazione**: conteggio dei file senza tag, senza classificazione e non trovati
- **Numero e dimensioni per tipo**
- **Numero per anno di acquisizione** (in fondo compaiono anche i file senza data di acquisizione)
- **Utilizzo dei tag (primi 30)**

Facendo clic su una voce, la ricerca nella scheda attiva della finestra principale viene sostituita dal relativo filtro (“Senza data di acquisizione” non è cliccabile). Ad esempio, selezionando “Senza tag” si ottiene l'elenco dei file privi di tag.

::: figure docs-statistics
alt: 'Finestra Statistiche: stato di organizzazione, conteggio per tipo, anno di acquisizione e utilizzo dei tag'
:::

## Attività in background e log

- **Attività in background** nella barra di stato mostra l'avanzamento di aggiunta file, aggiornamento metadati, calcolo hash e altro.
- Se vengono registrati errori, la barra di stato ne indica il numero: fare clic per aprire la **Console log** (raggiungibile anche da **Menu** &gt; **Guida**).
