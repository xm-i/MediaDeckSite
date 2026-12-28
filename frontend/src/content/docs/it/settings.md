---
title: Impostazioni
description: 'Tutte le sezioni della finestra Impostazioni e come modificare il percorso di salvataggio dei dati.'
---

# Impostazioni

Si apre da **Menu** &gt; **Impostazioni / Settings**. Le modifiche vengono salvate immediatamente.

## Ambiente

::: figure docs-settings
alt: 'Pagina Ambiente della finestra Impostazioni: tema, colore principale ed effetto di sfondo'
:::

- **Tema**: Usa impostazioni di sistema, Tema chiaro o Tema scuro
- **Colore principale**: Usa impostazione di Windows, Blu tenue, Ardesia, Verde salvia o Indaco tenue. Usato per selezioni e pulsanti primari
- **Effetto di sfondo**: effetto di trasparenza per lo sfondo delle finestre (Mica o Acrylic)
- **Apri cartella dati**: apre la cartella in cui vengono salvati impostazioni e database
- **Verifica automaticamente la disponibilità di nuove versioni**: controlla all'avvio e ogni 6 ore mentre l'app è aperta, avvisando tramite notifica e pulsante nella barra del titolo. L'aggiornamento avviene direttamente dall'app

## Interfaccia

- **Mostra il pulsante Chiudi nelle schede**: disattivarla per evitare chiusure accidentali delle schede
- **Mostra l'ordinamento / il raggruppamento / i filtri nella barra degli strumenti**: gli elementi disattivati vengono mostrati nel riquadro sinistro
- **Riprendi dall'ultima posizione** (**Riproduzione video**): memorizza il punto di interruzione dei video di almeno 5 minuti e riprende da lì alla riapertura (i video visti quasi fino alla fine o più brevi di 5 minuti ripartono dall'inizio). Se disattivata, i video partono sempre dall'inizio e la posizione non viene salvata
- **Anteprima dei video al passaggio del mouse** (**Riproduzione video**): soffermando il cursore su un video nella griglia parte un'anteprima senza audio dalla posizione della miniatura; spostandolo a sinistra o a destra varia la posizione e allontanandolo si arresta
- **Passa al file successivo dopo la classificazione** (**Classificazione**): nel visualizzatore dettagli e a schermo intero passa automaticamente al file successivo dopo aver assegnato una classificazione con i tasti numerici (non avanza durante la presentazione)

## Lingua e area geografica / Language

In **Lingua di visualizzazione / Display language** è possibile scegliere **Predefinita di sistema / System Default** oppure una delle 11 lingue supportate. La modifica ha effetto al riavvio dell'app.

## Analisi

In **Estensioni da analizzare** si gestiscono le estensioni dei file e i tipi di media inclusi nella scansione. Usare **Aggiungi estensione** per aggiungerne una nuova (es.: `.mp4`) indicando il tipo di media.

## Miniature

- **Dimensioni miniature piccole (px)**: lato lungo delle miniature usate negli elenchi
- **Crea miniature grandi (escluse le immagini)**: genera miniature ad alta risoluzione anche per video, PDF, archivi compressi e altri formati non immagine (per le immagini viene sempre usato il file originale)
- **Dimensioni miniature grandi (px)**

Le modifiche valgono per le miniature create in seguito. Quelle esistenti si possono ricreare con [Rigenerazione in blocco delle miniature](/docs/tools).

## Ricerca

- **Caricamento iniziale**: numero di elementi mostrati al primo caricamento
- **Caricamento incrementale**: numero di elementi aggiunti a ogni caricamento successivo
- **Caricamento massimo**: numero massimo di elementi visualizzati

## Programmi esterni

Usare **Aggiungi programma** per registrare applicazioni con cui aprire i file di un determinato tipo di media (ad esempio VLC per i video).

- **Nome strumento** e **Percorso**: nome visualizzato e file eseguibile
- **Argomenti**: se lasciato vuoto viene passato automaticamente `"{path}"`
- **Argomenti con posizione**: usati dalle voci “dalla posizione della miniatura” e “dalla pagina della miniatura”
- **Predefinito**: se attivo, questo programma viene usato come predefinito per quel tipo di media

| Segnaposto    | Descrizione                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------- |
| `{path}`      | Percorso completo del file (racchiuso automaticamente tra virgolette doppie)                      |
| `{dir}`       | Percorso della cartella padre (racchiuso automaticamente tra virgolette doppie)                   |
| `{name}`      | Nome del file con estensione (es.: photo.jpg)                                                     |
| `{namenoext}` | Nome del file senza estensione (es.: photo)                                                       |
| `{ext}`       | Estensione del file, punto incluso (es.: .jpg)                                                    |
| `{seconds}`   | Posizione di inizio riproduzione in secondi (es. 83.5) *Solo argomenti con posizione              |
| `{ms}`        | Posizione di inizio riproduzione in millisecondi (es. 83500) *Solo argomenti con posizione        |
| `{time}`      | Posizione di inizio riproduzione in ore:minuti:secondi (es. 00:01:23.500) *Solo argomenti con posizione |
| `{page}`      | Numero della pagina iniziale, contando da 1 (es. 12) *Solo argomenti con posizione                |

## Cambiare il percorso di salvataggio della raccolta

Per aprire la cartella contenente impostazioni, file di stato, miniature e database, selezionare **Apri cartella dati** in Impostazioni sotto **Ambiente** &gt; **Dati** (per la versione portabile il percorso predefinito è `%AppData%\MediaDeck`; la versione Microsoft Store usa la cartella dati dell'app dello Store). Nella versione portabile, avviare MediaDeck con `--base` per utilizzare un'altra cartella.

`MediaDeck.exe --base C:\MediaDeckData`
