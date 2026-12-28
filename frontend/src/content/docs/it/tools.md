---
title: Strumenti
description: 'Rilevamento file duplicati, conferma sincronizzazione file, selezione e rigenerazione in blocco delle miniature, statistiche e manutenzione (backup e ripristino).'
---

# Strumenti

## Rilevamento file duplicati

**Menu** &gt; **Rilevamento file duplicati** trova i file con contenuto identico anche se hanno nomi diversi.

1. Scegliere il **Metodo di confronto**: **1 MB iniziale (veloce)** è più rapido, ma in rari casi potrebbe considerare identici due file diversi; **Intero file (preciso)** garantisce un risultato esatto.
2. Fare clic su **Avvia rilevamento** per visualizzare i gruppi di duplicati e lo spazio recuperabile. Selezionando un gruppo, i file identici compaiono come schede affiancate con miniatura e dettagli (cartella, risoluzione, data di modifica, classificazione, numero di tag e numero di utilizzi). Le righe colorate indicano la data di modifica meno recente, la classificazione più alta, il maggior numero di tag e il maggior numero di utilizzi nel gruppo, per aiutare a scegliere quale file conservare.
3. Da ogni scheda è possibile usare **Apri file**, **Mostra in Esplora file** o **Sposta nel Cestino**.

Gli hash usati per il confronto vengono calcolati in background; i file per i quali il calcolo dell'hash non è ancora terminato non vengono inclusi.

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
- **Ricrea nello stesso modo delle miniature attuali**: ricrea ogni miniatura dalla stessa posizione del video, pagina del PDF, immagine dell'archivio o elemento del gruppo di cartelle della miniatura attuale (utile dopo aver cambiato le dimensioni). Le miniature impostate da un altro file immagine vengono saltate (tuttavia, le miniature create nella v1.2.0 o precedenti, anche se scelte manualmente o impostate da un altro file immagine, vengono generate automaticamente con lo stesso metodo predefinito usato quando il file è stato aggiunto per la prima volta alla raccolta).
- **Riprova anche i file con errori di lettura**: riprova anche i file che in precedenza non erano stati letti correttamente.

Anche chiudendo la finestra, l'operazione prosegue in background. Da **Attività in background** nella barra di stato è possibile controllare l'avanzamento o riaprire la finestra.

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

## Manutenzione

Da **Menu** &gt; **Manutenzione** è possibile creare, ripristinare ed eliminare i backup del database che contiene tag, classificazioni, album e altri dati (impostazioni, miniature e file multimediali originali non sono inclusi).

- **Esegui backup ora**: crea un backup del database nello stato corrente mentre MediaDeck è in esecuzione.
- **Backup automatici**: vengono creati automaticamente anche prima che un aggiornamento modifichi la struttura del database e prima di un ripristino. Non vengono eliminati automaticamente; usare **Elimina** per spostare nel Cestino quelli non più necessari.
- **Ripristina**: premendo **Ripristina** e confermando, MediaDeck si riavvia e riporta il database a quel punto. Anche il database corrente viene sottoposto a backup automatico prima del ripristino, così da poter tornare indietro (i backup creati con una versione più recente di MediaDeck non possono essere ripristinati su una versione precedente).

## Attività in background e log

- **Attività in background** nella barra di stato mostra l'avanzamento di aggiunta file, aggiornamento metadati, calcolo hash, rigenerazione in blocco delle miniature e altro.
- Se vengono registrati errori, la barra di stato ne indica il numero: fare clic per aprire la **Console log** (raggiungibile anche da **Menu** &gt; **Guida**). Nella console log è possibile selezionare le righe e premere <kbd>Ctrl</kbd>+<kbd>C</kbd> per copiarle.
