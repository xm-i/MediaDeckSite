---
title: Finestra principale
description: 'Struttura della finestra principale, schede e finestre, le quattro viste e come aprire, copiare, rinominare, spostare ed eliminare i file.'
---

# Finestra principale

## Struttura della finestra principale

::: figure docs-main-window
alt: 'Finestra principale di MediaDeck: elenco delle cartelle a sinistra, griglia delle miniature al centro e riquadro dei dettagli a destra'
items:
  - Schede
  - Menu
  - 'Riquadro sinistro (Cartelle, Album, Tag)'
  - 'Barra degli strumenti (barra di ricerca, Ordinamento, Raggruppamento, Filtro)'
  - Visualizzatore
  - Riquadro dei dettagli
  - 'Barra di stato (cambio vista, dimensioni miniature)'
:::

| Area                        | Contenuto                                                                                                                                    |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Barra del titolo**        | Schede, notifiche **Modifiche ai file (N)** e **Aggiornamento** (solo quando presenti), pulsante **Menu**                                    |
| **Riquadro sinistro**       | Elenchi **Cartella**, **Album** e **Tag**. La selezione definisce l'ambito visualizzato                                                      |
| **Barra degli strumenti**   | Barra di ricerca, **Ordinamento**, **Raggruppamento** e **Filtro**                                                                           |
| **Visualizzatore**          | Risultati della ricerca, nelle quattro viste Griglia, Elenco, Dettagli e Mappa                                                               |
| **Riquadro dei dettagli**   | Informazioni, classificazione, descrizione e tag dei file selezionati                                                                        |
| **Barra di stato**          | Conteggio e tempo di ricerca, cambio vista, dimensioni delle miniature, **Visualizza** (informazioni sovrapposte), attività in background    |

Trascinare i bordi tra i riquadri per ridimensionarli. Il riquadro sinistro e il riquadro dei dettagli possono essere nascosti o mostrati tramite i pulsanti in alto nei riquadri oppure con <kbd>Ctrl</kbd>+<kbd>B</kbd> (riquadro sinistro) e <kbd>Ctrl</kbd>+<kbd>Maiusc</kbd>+<kbd>B</kbd> (riquadro dei dettagli). Quando sono nascosti, è possibile riaprirli dai pulsanti ai bordi della finestra. Ordinamento, Raggruppamento e Filtro possono essere spostati nel riquadro sinistro in Impostazioni sotto **Interfaccia** &gt; **Barra degli strumenti**.

**Menu** contiene Gestione tag, Gestione cartelle, Rilevamento file duplicati, Statistiche, Visualizzatore web, Manutenzione, Impostazioni / Settings, Guida (Informazioni su MediaDeck, Informazioni sulla licenza, Invia feedback, Console log) ed Esci.

## Schede e finestre

- Premere <kbd>Ctrl</kbd>+<kbd>T</kbd> per aprire una nuova scheda e <kbd>Ctrl</kbd>+<kbd>W</kbd> per chiuderla. La nuova scheda eredita lo stato dell'ultima scheda usata.
- Ogni scheda salva autonomamente ricerca, ordinamento, filtri, raggruppamento, vista, larghezza dei riquadri ed espansione degli alberi, ripristinandoli al riavvio successivo. Anche posizione e dimensioni della finestra vengono memorizzate e ripristinate all'avvio successivo.
- È possibile trascinare le schede per riordinarle, spostarle nella barra delle schede di un'altra finestra oppure portarle fuori dalla finestra per aprirle in una nuova finestra.
- Per rinominare una scheda, oltre a fare clic con il pulsante destro e scegliere **Rinomina scheda**, è possibile fare doppio clic sulla scheda oppure selezionarla e premere <kbd>F2</kbd>.
- Fare clic con il pulsante destro del mouse su una scheda per scegliere **Rinomina scheda**, **Sposta la scheda in una nuova finestra**, **Sposta la scheda in un'altra finestra** o **Chiudi scheda**.
- Chiudendo una finestra che contiene ancora schede, è possibile spostarle in un'altra finestra oppure chiuderle.
- Per evitare chiusure accidentali, disattivare il pulsante Chiudi in Impostazioni sotto **Interfaccia** &gt; **Schede** (è sempre possibile chiudere le schede dal menu contestuale).

## Le quattro viste

Si cambiano tramite i pulsanti nella barra di stato.

| Vista        | Contenuto                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------- |
| **Griglia**  | Mostra le miniature. Regolare le dimensioni dalla barra di stato e usare **Visualizza** per sovrimpressione o dettagli |
| **Elenco**   | Tabella con nome file, risoluzione, dimensioni, data creazione e classificazione                                      |
| **Dettagli** | Anteprima grande con la striscia di miniature in basso. Vedere [Visualizzatore dettagli](/docs/viewer)                |
| **Mappa**    | Mostra sulla mappa i file dotati di coordinate. Vedere [Mappa](/docs/map)                                             |

Nella vista Griglia, posizionando il mouse su un video e attendendo un istante parte un'anteprima senza audio dalla posizione della miniatura. Spostando il cursore a sinistra o a destra cambia la posizione di riproduzione e allontanandolo l'anteprima si ferma (disattivabile in Impostazioni sotto **Interfaccia** &gt; **Riproduzione video**).

Con molti risultati, il caricamento avviene in batch. Selezionare **Carica altri** in fondo all'elenco per mostrare gli elementi successivi (le quantità sono configurabili in Impostazioni sotto **Ricerca**).

## Aprire i file

- Premere <kbd>Enter</kbd> o fare doppio clic per aprire il file nel programma esterno predefinito impostato per quel tipo di media; in assenza di un programma predefinito viene usata l'app associata da Windows (un gruppo di cartelle apre la propria cartella dentro MediaDeck).
- Per visualizzare il file direttamente in MediaDeck, passare alla vista [Dettagli](/docs/viewer).
- Gli altri programmi registrati in [Programmi esterni](/docs/settings) compaiono nel menu contestuale come **Apri con &lt;nome strumento&gt;** (oppure **Apri con programma esterno** se il nome strumento è vuoto).
- Con **Riproduci dalla posizione della miniatura** (video) e **Mostra dalla pagina della miniatura** (PDF e archivi compressi) si apre il file dal punto usato per la miniatura.

## Operazioni sui file

Fare clic con il pulsante destro del mouse su uno o più file selezionati per accedere alle azioni seguenti:

| Azione                                         | Descrizione                                                                                                                               |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Apri cartella**                              | Apre Esplora file con il file selezionato                                                                                                 |
| **Copia percorso file**, **Copia file**        | Consente di incollare il percorso o il file in altre app                                                                                  |
| **Copia immagine**                             | Copia l'immagine stessa negli appunti                                                                                                     |
| **Rinomina...** (<kbd>F2</kbd>)                | Rinomina il file mantenendo classificazione e tag                                                                                         |
| **Sposta in...**                               | Sceglie la destinazione dall'albero delle cartelle aggiunte (solo all'interno della raccolta)                                             |
| **Sposta nel Cestino**                         | Sposta il file nel Cestino di Windows. Il file può essere ripristinato, ma tag e altre informazioni salvate in MediaDeck vanno perduti    |
| **Rimuovi dalla raccolta** (<kbd>Canc</kbd>)   | Rimuove il file dalla raccolta lasciando intatto il file su disco                                                                         |

Sono inoltre disponibili **Aggiungi ad album**, **Confronta affiancate** (quando sono selezionate da 2 a 4 immagini; vedere [Visualizzatore dettagli](/docs/viewer)), **Rigenera miniatura...**, **Aggiorna solo i metadati** e **Rielabora**. Trascinando un file in Esplora file o in un'altra applicazione viene creata una copia.

::: figure docs-context-menu
alt: Menu contestuale di un file
caption: Menu contestuale di un file
:::

## Trascinare per aggiungere

Trascinare file o cartelle da Esplora file sul visualizzatore per aggiungerli. Se si trovano al di fuori delle cartelle aggiunte, MediaDeck chiede conferma per aggiungere la cartella (o quella contenente il file) alla raccolta e avviare l'analisi.

## Indietro e avanti

Ogni modifica alle condizioni di ricerca viene salvata nella cronologia. Usare <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> oppure i pulsanti indietro/avanti del mouse per spostarsi.
