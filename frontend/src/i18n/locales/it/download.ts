import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Download',
  lead: 'MediaDeck è gratuito. È disponibile come app Microsoft Store e in versione portabile (zip), con le stesse funzionalità.',
  latest: (version, date) => `Ultima versione ${version} (rilasciata il ${date})`,
  changelog: 'Note sulla versione',
  storeTitle: 'Microsoft Store',
  storeRecommended: 'Consigliato',
  storeButton: 'Ottieni da Microsoft Store',
  storePoints: [
    'Basta installarla dallo Store per iniziare subito a usarla',
    "Aggiornamenti tramite lo Store o dall'avviso integrato nell'app",
    'Disinstallazione da “Impostazioni” di Windows > “App”',
  ],
  portableTitle: 'Portabile (zip)',
  portableX64: 'Scarica per x64',
  portableArm64: 'Scarica per ARM64',
  archHint:
    'La maggior parte dei PC richiede la versione x64. Scegliere ARM64 per PC con processore ARM, ad esempio Snapdragon.',
  portablePoints: [
    'Nessuna installazione richiesta: estrarre lo zip e avviare MediaDeck.exe',
    "Quando è disponibile una nuova versione, l'app lo segnala e si aggiorna da sola",
    "Avviare con l'opzione --base per scegliere dove salvare la raccolta (impostazioni, database e miniature)",
  ],
  smartScreenTitle: 'Se compare “PC protetto da Windows”',
  smartScreenBody:
    'La versione portabile non ha firma digitale del codice, quindi al primo avvio Microsoft Defender SmartScreen potrebbe mostrare un avviso.',
  smartScreenSteps: ['Fare clic su “Ulteriori informazioni”', 'Fare clic su “Esegui comunque”'],
  requirementsTitle: 'Requisiti di sistema',
  requirements: [
    { label: 'Sistema operativo', value: 'Windows 10 versione 1809 o successivo / Windows 11' },
    { label: 'CPU', value: 'x64 o ARM64' },
    { label: 'Lingue', value: "11 lingue (selezionabili nell'app o in base al sistema)" },
    { label: 'Prezzo', value: 'Gratuito (open source con licenza GNU GPL v3.0)' },
  ],
  sourceTitle: 'Codice sorgente',
  sourceBody:
    'Il codice sorgente è pubblicato su GitHub. I sorgenti di ogni versione sono disponibili dal relativo tag di rilascio.',
  sourceLink: 'Repository GitHub',
  olderLink: 'Versioni precedenti',
}

export default download
