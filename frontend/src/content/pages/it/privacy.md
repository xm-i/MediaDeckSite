---
title: Informativa sulla privacy
description: 'Informazioni gestite dall''app MediaDeck e dal sito web (feedback ricevuti e connessioni di rete).'
lead: 'Questa informativa descrive quali dati vengono gestiti da MediaDeck (l''app) e da questo sito web (mediadeck.xm-i.net).'
lastUpdated: '2026-12-25'
---

Ultimo aggiornamento: 2026-12-25

Questa pagina è una traduzione dell'originale giapponese. In caso di discrepanze, prevale la versione giapponese.

## L'applicazione

MediaDeck crea la raccolta leggendo i file presenti nelle cartelle aggiunte sul PC. Il contenuto della raccolta (file, tag, classificazioni, note, posizioni delle foto, database e miniature) resta salvato unicamente sul PC e non viene mai inviato all'esterno, nemmeno allo sviluppatore. Non è presente alcuna telemetria automatica.

L'applicazione si connette a Internet solo nei seguenti casi:

| Connessione        | Dati inviati                                                                                                                                                                                                                                                                                                           |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verifica aggiornamenti | Per controllare la disponibilità di nuove versioni, la versione portabile contatta GitHub e quella Microsoft Store contatta lo Store (inviando la versione dell'app). Entrambe recuperano le note sulla versione da GitHub. Se l'app è visualizzata in una lingua diversa dall'inglese o dal giapponese, richiede le note in quella lingua, quindi GitHub viene a conoscenza anche della lingua di visualizzazione. Nessun dato della raccolta viene inviato. |
| Vista mappa        | Le immagini della mappa vengono scaricate dai server di tile di OpenStreetMap. Poiché vengono richieste le immagini dell'area visibile, l'indirizzo IP e tale area sono visibili a OpenStreetMap ([informativa sulla privacy di OpenStreetMap Foundation](https://osmfoundation.org/wiki/Privacy_Policy)). Foto e coordinate esatte non vengono inviate. |
| Invio di feedback  | Solo quando si fa clic su “Invia”, le informazioni elencate in “Informazioni ricevute tramite feedback” vengono trasmesse allo sviluppatore.                                                                                                                                                                           |

Il Visualizzatore web consente ai dispositivi della stessa rete locale di connettersi a un server eseguito sul PC. I contenuti della raccolta vengono scambiati esclusivamente tra il PC e tali dispositivi e non vengono mai inviati allo sviluppatore.

## Informazioni ricevute tramite feedback

Riceviamo i contenuti inviati dalla finestra “Invia feedback” dell'app e dalla pagina [Feedback](/feedback) di questo sito web.

| Dato                                                                                                                    | Obbligatorio / facoltativo                               |
| ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Tipo, oggetto e dettagli                                                                                                | Obbligatorio                                             |
| Contatto (indirizzo email o account social)                                                                             | Facoltativo                                              |
| Screenshot                                                                                                              | Facoltativo                                              |
| Ambiente (versione dell'app, sistema operativo, ecc.)                                                                   | Facoltativo (nell'app è possibile scegliere se allegarlo)|
| Statistiche della raccolta (solo numeri: conteggio file, dimensione DB, ecc.; senza percorsi, nomi di cartelle o tag)   | Facoltativo (solo dall'app)                              |
| Log recenti (massimo 100 righe; i nomi utente presenti nei log vengono oscurati)                                        | Facoltativo (solo dall'app; disattivato per default)     |
| Indirizzo IP del mittente e data/ora di invio                                                                           | Registrati automaticamente                               |

### Finalità del trattamento

- Indagare e risolvere bug e migliorare le funzionalità di MediaDeck
- Contattare o rispondere al mittente qualora abbia indicato un recapito
- Utilizzare l'indirizzo IP per prevenire invii massivi automatici e abusi

I dati non vengono utilizzati per altri scopi né ceduti a terzi per pubblicità o finalità simili.

### Servizi esterni utilizzati

- **Cloudflare Turnstile**: protegge il modulo di feedback di questo sito da invii automatici (bot). A scopo di verifica, alcune informazioni del browser vengono inviate a Cloudflare ([informativa sulla privacy di Turnstile](https://www.cloudflare.com/turnstile-privacy-policy/)).
- **Slack**: utilizzato per notificare lo sviluppatore alla ricezione di nuovo feedback. La notifica contiene i dati inviati.

### Conservazione e cancellazione

I feedback ricevuti vengono conservati nel database di un server gestito dallo sviluppatore per il tempo necessario al miglioramento del prodotto. Per richiedere la cancellazione di un feedback inviato, contattarci tramite la pagina Feedback o su [GitHub Issues](https://github.com/xm-i/MediaDeck/issues) indicando data/ora approssimative dell'invio e l'oggetto.

## Questo sito web

- Per conoscere il numero di visite e la velocità di caricamento delle pagine viene utilizzato Cloudflare Web Analytics. A Cloudflare vengono inviate informazioni come la pagina visitata, la pagina di provenienza e il tempo di caricamento. Secondo Cloudflare, non vengono utilizzati cookie né localStorage e le persone non vengono identificate in base all'indirizzo IP o alle informazioni del browser ([informazioni su Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)).
- Non vengono utilizzati cookie né strumenti di tracciamento per scopi pubblicitari.
- La scelta della lingua di visualizzazione viene salvata esclusivamente nel browser (localStorage).
- Solo sulle pagine in giapponese vengono caricati da Google Fonts i caratteri giapponesi utilizzati su sistemi diversi da Windows, pertanto solo in quel caso il browser si connette ai server di Google.
- Il server registra log di accesso standard per la risoluzione di problemi tecnici e la prevenzione degli abusi.

## Modifiche e contatti

Eventuali modifiche alla presente informativa verranno pubblicate in questa pagina aggiornandone la data. Per domande è possibile scrivere tramite la pagina [Feedback](/feedback).
