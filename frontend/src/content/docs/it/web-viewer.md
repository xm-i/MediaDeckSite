---
title: Visualizzatore web
description: 'Sfogliare la raccolta dal browser di smartphone o tablet: connessione, PIN e HTTPS.'
---

# Visualizzatore web

Il Visualizzatore web consente di consultare la raccolta del PC dal browser di uno smartphone o tablet connesso alla stessa rete, senza installare alcuna app sul dispositivo.

::: note
Possono connettersi solo i dispositivi nella stessa rete locale. Usare la funzione unicamente su una rete attendibile, come quella di casa, ed evitare reti Wi-Fi pubbliche.
:::

## Connessione

1. Aprire **Menu** &gt; **Visualizzatore web**.
2. Fare clic su **Avvia**. Al primo avvio Windows Firewall potrebbe chiedere l'autorizzazione.
3. Scansionare il **Codice QR** con la fotocamera dello smartphone oppure immettere l'**URL** nel browser.

- Il server continua a funzionare anche chiudendo la finestra; per fermarlo fare clic su **Arresta**.
- Attivando **Avvia all'apertura di MediaDeck**, il server parte automaticamente a ogni avvio.
- Se il PC è connesso a più reti, scegliere in **Indirizzo del codice QR** quello corrispondente alla rete dello smartphone.

::: figure docs-web-viewer-window
alt: Finestra del Visualizzatore web con stato del server e codice QR per la connessione
items:
  - Avvia / Arresta
  - Impostazioni di connessione
  - Codice QR e URL
:::

## Funzioni nel browser

- Ricerca per parola chiave con suggerimenti di tag e cartelle
- **Sfoglia** consente di filtrare per cartella, tag o album, oltre che per valutazione o con i filtri salvati nell'app
- Filtro per tipo di media (tutti, immagini, video, PDF, archivi compressi)
- Ordinamento (predefinito per data aggiunta; supporta anche le condizioni salvate nell'app e l'ordine inverso)
- Visualizzazione di foto e video: scorrere per passare al precedente o al successivo, pizzicare o toccare due volte per ingrandire. ⓘ mostra data di scatto, tag, valutazione e altro; in ⋯ si trovano **Presentazione** e il download
- I video riprendono dalla stessa posizione dell'app. È possibile anche cambiare la velocità di riproduzione e spostarsi di 10 secondi
- Formati non gestiti dai browser come HEIC, RAW, MKV e WMV vengono convertiti al momento. Per i video non riproducibili nel browser è possibile usare **Copia URL per lettore esterno** e aprirli in app come VLC.

::: figure docs-web-viewer-phone
alt: Il Visualizzatore web aperto nel browser di uno smartphone
caption: Il Visualizzatore web nel browser di uno smartphone
:::

## Leggere archivi compressi e PDF

- Aprire un file e toccare **Leggi** per leggerlo pagina per pagina senza scaricarlo
- Per voltare pagina, scorrere o toccare il bordo sinistro o destro dello schermo. Toccando il centro si mostra o si nasconde la barra per passare a un'altra pagina
- La freccia in alto a destra cambia il verso di lettura (da sinistra a destra o da destra a sinistra). Il browser ricorda la scelta
- Alla successiva apertura il file riparte dalla pagina a cui si era arrivati. Scaricare i file che non si aprono qui, ad esempio quelli protetti da password

## Impostazioni di connessione

| Impostazione         | Descrizione                                                                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Richiedi un PIN**  | Se attivata, possono accedere solo i dispositivi che scansionano il codice QR o che immettono il PIN a 6 cifre dopo aver aperto l'URL. Non mostrare il codice QR ad altri      |
| **Usa HTTPS**        | Crittografa la connessione. Richiede un certificato (vedere sotto)                                                                                                             |
| **Numero di porta**  | Da modificare se un'altra app usa già la stessa porta (80, 443, 1024–65535)                                                                                                    |
| **Nome di dominio**  | Se questo PC dispone di un nome tramite server DNS o file hosts, immetterlo qui per usarlo nell'URL e nel codice QR                                                            |
| **Mantieni attivo il PC durante la visualizzazione** | Impedisce la sospensione automatica del PC durante la consultazione da smartphone o altri dispositivi. Attivata per impostazione predefinita |

Quando **Richiedi un PIN** è attivo, facendo clic su **Rigenera** in **Rigenera il codice QR e il PIN** tutti i dispositivi vengono disconnessi. Codice QR e PIN cambiano anche a ogni riavvio di MediaDeck, ma i dispositivi già connessi restano tali per 30 giorni dall'ultimo utilizzo.

**Dispositivi recenti** elenca i dispositivi connessi e quelli che hanno consultato la libreria dall'avvio di MediaDeck. Quando **Richiedi un PIN** è attivo, **Disconnetti** disconnette un singolo dispositivo.

## Certificato HTTPS

- **Crea con MediaDeck**: genera un certificato autofirmato per nome del PC, nome di dominio e indirizzi IP. Il browser mostrerà un avviso finché il certificato non viene considerato attendibile sul dispositivo.
- **Importa da file**: importa un certificato PFX (.pfx / .p12) o PEM (.pem / .crt / .cer) con la relativa chiave privata. Un certificato emesso per il nome di dominio evita gli avvisi del browser.

Il certificato e la sua chiave privata vengono salvati nell'archivio certificati di Windows dell'utente corrente.
