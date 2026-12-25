import type { FaqMessages } from '../../types'

const faq: FaqMessages = {
  title: 'Domande frequenti',
  lead: 'Risposte alle domande più comuni prima e dopo aver iniziato a usare MediaDeck.',
  more: 'Se una domanda non è presente qui, inviarla tramite la pagina Feedback o su GitHub Issues.',
  downloadLink: 'Download',
  feedbackLink: 'Feedback',
  groups: [
    {
      title: 'Ottenere MediaDeck',
      items: [
        {
          id: 'free',
          q: 'È davvero gratuito? Ci sono pubblicità?',
          a: [
            'Sì, è gratuito, senza pubblicità né piani a pagamento. Il codice sorgente è rilasciato con licenza GNU GPL v3.0.',
          ],
        },
        {
          id: 'store-or-zip',
          q: 'Qual è la differenza tra la versione Microsoft Store e la versione portabile (zip)?',
          a: [
            "Le funzionalità sono identiche. La versione Store si installa dallo Store; la versione portabile non richiede installazione, basta estrarre lo zip. Entrambe si aggiornano direttamente dall'app. In caso di dubbio, consigliamo la versione Store.",
          ],
        },
        {
          id: 'smartscreen',
          q: 'Avviando la versione portabile compare “PC protetto da Windows”',
          a: [
            'La versione portabile non ha firma digitale del codice, quindi al primo avvio SmartScreen potrebbe mostrare un avviso. Fare clic su “Ulteriori informazioni” e poi su “Esegui comunque”. Se si preferisce evitare questo passaggio, usare la versione Microsoft Store.',
          ],
        },
        {
          id: 'requirements',
          q: 'Quali sono i requisiti di sistema?',
          a: ['Windows 10 versione 1809 o successivo, oppure Windows 11 (x64 o ARM64).'],
        },
      ],
    },
    {
      title: 'File e raccolta',
      items: [
        {
          id: 'files-stay',
          q: 'I file vengono spostati, copiati o caricati online?',
          a: [
            "No. MediaDeck si limita a leggere i file nelle cartelle aggiunte. La raccolta (database e miniature) resta sul PC e non viene mai inviata all'esterno.",
            "I file originali cambiano solo quando li si rinomina, sposta o sposta nel Cestino direttamente dall'app.",
          ],
        },
        {
          id: 'library-location',
          q: 'Dove viene salvata la raccolta?',
          a: [
            "È possibile aprirla con “Apri cartella dati” in Impostazioni sotto “Ambiente” > “Dati”. La versione portabile usa per impostazione predefinita %AppData%\\MediaDeck, mentre la versione Microsoft Store usa la cartella dati dell'app dello Store. Con la versione portabile, avviando MediaDeck con l'opzione --base si salvano impostazioni, database e miniature nella cartella scelta (es.: MediaDeck.exe --base C:\\MediaDeckData).",
          ],
        },
        {
          id: 'backup',
          q: 'Come si esegue il backup della raccolta?',
          a: [
            "Se serve eseguire il backup del solo database (tag, classificazioni, album ecc.), è possibile crearlo e ripristinarlo con l'app aperta da Menu → Manutenzione.",
            "Per eseguire il backup completo, incluse impostazioni e miniature, chiudere MediaDeck e copiare l'intera cartella della raccolta. L'app crea inoltre backup automatici prima che un aggiornamento modifichi la struttura del database e prima di un ripristino.",
          ],
        },
        {
          id: 'delete',
          q: 'Qual è la differenza tra “Rimuovi dalla raccolta” e “Sposta nel Cestino”?',
          a: [
            '“Rimuovi dalla raccolta” (tasto Canc) rimuove il file solo dalla raccolta e lascia intatto il file su disco. “Sposta nel Cestino” sposta il file nel Cestino di Windows. In entrambi i casi i tag, la classificazione e le altre informazioni registrate in MediaDeck vanno perse.',
          ],
        },
        {
          id: 'moved-outside',
          q: 'Cosa succede se si spostano o rinominano i file in Esplora file?',
          a: [
            "MediaDeck rileva la modifica e mostra una notifica nella barra del titolo. Nella finestra di conferma si sceglie quali modifiche applicare alla raccolta. Rinominando o spostando i file dentro l'app, le modifiche vengono applicate subito mantenendo tag e classificazioni.",
          ],
        },
      ],
    },
    {
      title: 'Visualizzazione e formati supportati',
      items: [
        {
          id: 'archives',
          q: 'I file 7z e RAR non compaiono',
          a: [
            '7z e RAR sono inclusi nelle estensioni da analizzare solo nelle nuove installazioni. Se si usava una versione precedente, aggiungere .7z e .rar in “Estensioni da analizzare” nelle Impostazioni.',
          ],
        },
        {
          id: 'unreadable',
          q: 'Alcuni archivi compressi non mostrano la miniatura',
          a: [
            "Anche gli archivi illeggibili vengono aggiunti alla raccolta senza miniatura, con una notifica dedicata. Verificare che i file non siano danneggiati. Dopo aver aggiornato a una versione con supporto migliorato, eseguire “Rigenerazione in blocco delle miniature” con l'opzione “Riprova anche i file con errori di lettura” attiva.",
          ],
        },
        {
          id: 'language',
          q: 'Come si cambia la lingua di visualizzazione?',
          a: [
            "Selezionarla in “Lingua di visualizzazione / Display language” nelle Impostazioni e riavviare l'app. In ogni lingua la voce riporta anche l'etichetta inglese per essere trovata facilmente anche se non si comprende la lingua corrente.",
          ],
        },
        {
          id: 'phone',
          q: 'Si può sfogliare la raccolta da smartphone?',
          a: [
            'Avviare “Visualizzatore web” dal menu e scansionare il codice QR: smartphone e tablet sulla stessa rete possono sfogliare la raccolta dal browser. Usare la funzione solo su una rete attendibile, come quella di casa.',
          ],
        },
      ],
    },
    {
      title: 'Supporto',
      items: [
        {
          id: 'report',
          q: 'Cosa fare se si trova un bug?',
          a: [
            "Inviarlo da “Menu” > “Guida” > “Invia feedback” nell'app: in questo modo si possono allegare versione dell'app e sistema operativo per velocizzare l'analisi. Se l'app non si avvia, usare la pagina Feedback di questo sito oppure GitHub Issues.",
          ],
        },
      ],
    },
  ],
}

export default faq
