---
title: Visualizzatore dettagli
description: 'Zoom, schermo intero, presentazione, controlli video, scorrimento di PDF e archivi compressi e apertura in programmi esterni.'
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
- Ruotare la rotellina del mouse sopra l'immagine per ingrandire/ridurre, oppure sopra la striscia di miniature per cambiare file.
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
| **Indietro di 10 secondi** / **Avanti di 10 secondi**  | <kbd>Maiusc</kbd>+<kbd>←</kbd> / <kbd>Maiusc</kbd>+<kbd>→</kbd> di 5 secondi |
| **Velocità di riproduzione**, **Disattiva audio**      | Volume e stato audio vengono mantenuti anche nel video successivo            |

Nel menu **Altre opzioni** (...) si trovano inoltre:

::: figure docs-video-controls
alt: Barra di controllo video e menu Altre opzioni
:::

- **Riproduzione a ciclo continuo** e ripetizione A-B (**Imposta punto A** / **Imposta punto B**)
- **Traccia audio** e **Sottotitoli**
- **Imposta il fotogramma corrente come miniatura**
- **Salva fermo immagine** (salvato come PNG nella cartella `Immagini\MediaDeck`)

## PDF e archivi compressi

- Gli archivi ZIP, 7z e RAR mostrano le immagini interne come pagine da sfogliare con <kbd>PageUp</kbd> / <kbd>PageDown</kbd> o con la rotellina del mouse (<kbd>←</kbd> / <kbd>→</kbd> passano comunque al file precedente o successivo).
- Con **Mostra dalla pagina della miniatura** nel menu contestuale il file viene aperto direttamente alla pagina usata per la miniatura.

## Aprire in programmi esterni

I file possono essere aperti anche con le applicazioni registrate in **Programmi esterni** nelle Impostazioni. Se sono stati configurati **Argomenti con posizione**, dal menu contestuale è possibile scegliere **Apri con &lt;nome strumento&gt; dalla posizione della miniatura** oppure **Apri con &lt;nome strumento&gt; dalla pagina della miniatura** (o “Apri con programma esterno...” se il nome strumento è vuoto) per avviare il video al punto corretto o aprire PDF e archivi alla pagina corrispondente ([Impostazioni](/docs/settings)).
