---
title: Per iniziare
description: 'Panoramica di MediaDeck, requisiti, installazione, aggiunta delle cartelle, file supportati e posizione dei dati.'
---

# Per iniziare

MediaDeck è un'applicazione per Windows che raccoglie foto, video, PDF e archivi compressi presenti sul PC in una raccolta da cercare e organizzare, semplicemente aggiungendo le relative cartelle. I file non vengono spostati, copiati né caricati online, e anche la raccolta (database e miniature) resta sul PC.

## Requisiti

- Windows 10 versione 1809 o successivo, oppure Windows 11
- x64 o ARM64
- Lingue di visualizzazione: giapponese, inglese, cinese semplificato, cinese tradizionale, coreano, tedesco, spagnolo, francese, portoghese brasiliano, russo e italiano

## Installazione

Scegliere una delle due opzioni seguenti. Offrono le stesse funzionalità ed entrambe si aggiornano direttamente dall'app.

- **Microsoft Store (consigliato)**: installare da [Microsoft Store](https://apps.microsoft.com/detail/9p4g7d3p2xm4).
- **Versione portabile**: scaricare il file zip dalla pagina [Download](/download), estrarlo in una cartella a scelta e avviare `MediaDeck.exe`. Al primo avvio potrebbe comparire l'avviso di SmartScreen (“Ulteriori informazioni” → “Esegui comunque”).

## Aggiungere le prime cartelle

1. Aprire **Menu** a destra nella barra del titolo e selezionare **Gestione cartelle**.
2. Fare clic su **Aggiungi** e scegliere una cartella contenente foto o video.
3. L'analisi si avvia in background. Lo stato di avanzamento è visibile in “Attività in background” nella barra di stato e i file compaiono nell'elenco man mano che vengono aggiunti.

Una volta aggiunte le cartelle, è possibile cercare dalla barra di ricerca o aggiungere tag nel riquadro dei dettagli. Per proseguire, consultare [Finestra principale](/docs/basic-operations).

::: figure docs-folder-manager
alt: 'Finestra Gestione cartelle: elenco delle cartelle aggiunte e impostazioni cartella'
items:
  - Aggiungi
  - Analizza tutto
  - 'Impostazioni cartella (Raggruppa sottocartelle, Analizza automaticamente all''avvio)'
:::

## File supportati

| Tipo                  | Formati                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Immagini**          | JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm e altri |
| **Video**             | MP4, MKV, AVI, MOV, WebM, WMV e altri formati leggibili da FFmpeg                                                       |
| **PDF**               | Anteprima delle pagine e miniature                                                                                      |
| **Archivi compressi** | ZIP, 7z, RAR (un'immagine contenuta viene usata come miniatura e le pagine si sfogliano nel visualizzatore dettagli)    |

::: note
WebP, PSD, i formati RAW delle fotocamere (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF e RW2), 7z e RAR sono inclusi per impostazione predefinita solo nelle nuove installazioni. Se si è aggiornato da una versione precedente o si desidera includere altri formati (ad esempio ICO, PCX o Netpbm), aggiungere le relative estensioni in Impostazioni sotto **Analisi** &gt; **Estensioni da analizzare**.
:::

## Dove viene salvata la raccolta

Per aprire la cartella contenente impostazioni, file di stato, miniature e database, selezionare **Apri cartella dati** in Impostazioni sotto **Ambiente** &gt; **Dati** (per la versione portabile il percorso predefinito è `%AppData%\MediaDeck`; la versione Microsoft Store usa la cartella dati dell'app dello Store).

Con la versione portabile, per usare un'altra cartella avviare MediaDeck specificandola con `--base` (sono supportati anche `--base=<percorso>` e `/base:<percorso>`).

`MediaDeck.exe --base C:\MediaDeckData`
