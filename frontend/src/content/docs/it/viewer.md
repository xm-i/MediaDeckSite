---
title: Visualizzatore dettagli
description: 'Zoom, schermo intero, presentazione, controlli video e ripresa della riproduzione, scorrimento di PDF e archivi compressi, confronto affiancato e apertura in programmi esterni.'
---

# Visualizzatore dettagli

Passando a **Dettagli** nella barra di stato, il file selezionato viene mostrato ingrandito con sotto una striscia di miniature (filmstrip).

## Operazioni di base

::: figure docs-detail-viewer
alt: Vista dettagli con anteprima grande e striscia di miniature in basso
items:
  - Anteprima
  - Striscia di miniature
  - Presentazione
:::

- Premere <kbd>←</kbd> / <kbd>→</kbd> per passare al file precedente o successivo.
- Ruotare la rotellina del mouse sopra l'immagine per ingrandire o ridurre e trascinare per spostare la visuale quando è ingrandita. Un doppio clic alterna tra adattamento allo schermo e dimensioni reali (o 2× se l'immagine è più piccola dello schermo). Sopra la striscia di miniature la rotellina fa scorrere le miniature.
- Premere <kbd>F11</kbd> per mostrare solo l'anteprima a schermo intero (barra laterale e barra di ricerca vengono nascoste). Premere <kbd>F11</kbd> o <kbd>Esc</kbd> per uscire.

## Presentazione

Fare clic sul pulsante Presentazione o premere <kbd>F5</kbd> per avviare una presentazione a schermo intero a partire dal file corrente.

- Muovendo il mouse compare la barra di controllo, dove si possono scegliere l'intervallo (in secondi) e l'ordine casuale; le scelte vengono ricordate.
- Premere <kbd>Barra spaziatrice</kbd> per mettere in pausa/riprendere e <kbd>Esc</kbd> per terminare.

## Video

La barra sotto il video raccoglie i comandi più usati:

| Controllo                                              | Note                                                                         |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| **Riproduci / Pausa**                                  |                                                                              |
| **Riproduci dall'inizio**                              | Avvia dall'inizio anche se è presente una posizione salvata                  |
| **Indietro di 10 secondi** / **Avanti di 10 secondi**  | <kbd>Maiusc</kbd>+<kbd>←</kbd> / <kbd>Maiusc</kbd>+<kbd>→</kbd> di 5 secondi |
| **Velocità di riproduzione**, **Disattiva audio**      | Volume e stato audio vengono mantenuti anche nel video successivo            |

Per i video di almeno 5 minuti viene memorizzata l'ultima posizione e alla riapertura la riproduzione riprende da lì (i video visti per meno di 10 secondi o quasi fino alla fine ricominciano dall'inizio). La posizione è condivisa anche con il Visualizzatore web. L'opzione può essere disattivata in Impostazioni sotto **Interfaccia** &gt; **Riproduzione video**.

Nel menu **Altre opzioni** (...) si trovano inoltre:

::: figure docs-video-controls
alt: Barra di controllo video e menu Altre opzioni
:::

- **Riproduzione a ciclo continuo** e ripetizione A-B (**Imposta punto A** / **Imposta punto B**)
- **Traccia audio** e **Sottotitoli**
- **Imposta il fotogramma corrente come miniatura**
- **Salva fermo immagine** (salvato come PNG nella cartella `Immagini\MediaDeck`)

## PDF e archivi compressi

- Le pagine dei PDF e le immagini contenute negli archivi ZIP, 7z e RAR vengono mostrate una pagina alla volta e si sfogliano con <kbd>PageUp</kbd> / <kbd>PageDown</kbd> o con la rotellina del mouse (<kbd>←</kbd> / <kbd>→</kbd> passano comunque al file precedente o successivo). In basso a destra compare il numero della pagina corrente.
- Con **Mostra dalla pagina della miniatura** nel menu contestuale il file viene aperto direttamente alla pagina usata per la miniatura.

## Confronta affiancate

Selezionare da 2 a 4 immagini nella griglia o nell'elenco, fare clic con il pulsante destro e scegliere **Confronta affiancate** per esaminarle fianco a fianco.

- Sotto ogni immagine vengono mostrati nome del file, risoluzione, dimensioni del file, classificazione e data di scatto; la risoluzione massima e la dimensione maggiore vengono evidenziate.
- **Sincronizza zoom e spostamento** è attivo per impostazione predefinita: ingrandendo (con la rotellina o doppio clic) o trascinando un'immagine si spostano insieme anche le altre. Disattivandolo è possibile regolarle singolarmente; riattivandolo viene mantenuto lo scostamento.
- Fare clic su un'immagine o usare <kbd>←</kbd> / <kbd>→</kbd> per scegliere quella attiva, poi premere i tasti numerici (<kbd>1</kbd>–<kbd>5</kbd>, <kbd>0</kbd>) per classificarla oppure modificare tag e descrizione nel riquadro dei dettagli.
- Il pulsante **Rimuovi dal confronto** su ciascuna immagine permette di escludere le candidate una alla volta (i file non vengono eliminati). Rimuovendo l'ultima immagine o premendo <kbd>Esc</kbd> (o il pulsante **Chiudi**) si chiude il confronto.

## Aprire in programmi esterni

I file possono essere aperti anche con le applicazioni registrate in **Programmi esterni** nelle Impostazioni. Se sono stati configurati **Argomenti con posizione**, dal menu contestuale è possibile scegliere **Apri con &lt;nome strumento&gt; dalla posizione della miniatura** oppure **Apri con &lt;nome strumento&gt; dalla pagina della miniatura** (o “Apri con programma esterno...” se il nome strumento è vuoto) per avviare il video al punto corretto o aprire PDF e archivi alla pagina corrispondente ([Impostazioni](/docs/settings)).
