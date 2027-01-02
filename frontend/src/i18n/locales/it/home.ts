import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: 'Trova subito foto e video anche tra decine di migliaia di file.',
  heroLead:
    'MediaDeck è un gestore multimediale gratuito per Windows. Basta aggiungere le cartelle in cui si trovano già foto, video, PDF e archivi compressi per creare una raccolta in cui cercare, assegnare tag e visualizzare su mappa, senza spostare né copiare nulla.',
  heroMeta: 'Windows 10 (1809) o successivo · Gratuito · Open source (GNU GPL v3.0) · 11 lingue',
  heroPreviewThemeLabel: 'Tema anteprima',
  heroThemeLight: 'Chiaro',
  heroThemeDark: 'Scuro',
  download: 'Download',
  readDocs: 'Leggi la documentazione',
  heroShotAlt:
    "Finestra principale di MediaDeck: l'elenco delle cartelle a sinistra, le miniature delle foto al centro e i dettagli e i tag del file selezionato a destra.",
  featuresTitle: 'Funzioni principali',
  featuresLead:
    'È possibile sfogliare, cercare e assegnare tag già durante il caricamento, quindi anche con decine di migliaia di file non si resta mai in attesa. I file restano nelle loro cartelle e la raccolta (database e miniature) resta sul PC.',
  showcases: {
    search: {
      title: 'Cercare come si pensa',
      lead: 'Combinare tag, cartelle, album e parole chiave direttamente nella barra di ricerca.',
      points: [
        'Le condizioni su una riga sono combinate con AND; aggiungendo righe con “+ OR” si combinano con OR',
        'Fare clic con il pulsante destro del mouse su un token o digitare -parola per escludere',
        'Usare prop. per confrontare risoluzione, classificazione, dimensioni file, data acquisizione, durata e altro',
        'Salvare le ricerche frequenti come album intelligente per avere sempre i risultati più recenti',
        "Salvare ordinamenti e filtri come preset e passare dall'uno all'altro con un clic",
      ],
      docsLabel: 'Come funziona la ricerca',
      shotAlts: [
        'Due righe nella barra di ricerca con il tag waterfalls e la parola chiave japan, e sotto le foto che corrispondono a una delle due condizioni.',
      ],
    },
    tags: {
      title: 'Tag che gestiscono le varianti',
      lead: 'Assegnando a un tag una pronuncia e degli alias, “Mt. Fuji”, “Fujisan” e “富士山” trovano tutti lo stesso tag.',
      points: [
        'Organizzare i tag in categorie e gerarchie (Animale > Gatto): cercando il tag padre si trovano anche i file con i tag figli',
        'Assegnare tag a più file contemporaneamente, con suggerimenti durante la digitazione',
        'Aggiungere classificazioni e descrizioni da usare nella ricerca e ordinare per classificazione',
      ],
      docsLabel: 'Come funzionano i tag',
      shotAlts: [
        'Modifica del tag Mt. Fuji in Gestione tag, con un tag padre e due alias con pronuncia.',
      ],
    },
    map: {
      title: 'Vedere dove sono state scattate le foto',
      lead: 'Le coordinate vengono lette dalle foto e mostrate sulla mappa in base al luogo di scatto.',
      points: [
        'Le foto vicine sono raggruppate e si separano ingrandendo la mappa',
        "Con “Mostra quest'area in elenco” si elencano solo le foto nell'area visibile",
        'Per le foto prive di posizione, fare clic con il pulsante destro del mouse sulla mappa per impostarla: viene salvata solo nella raccolta, senza modificare i file',
      ],
      docsLabel: 'Come funziona la mappa',
      shotAlts: [
        "Segnaposto fotografici sulla mappa con il numero di foto per area e il pulsante “Mostra quest'area in elenco” in alto a destra.",
      ],
    },
    views: {
      title: 'Una panoramica sulle grandi raccolte',
      lead: "Raggruppare per data, cartella, risoluzione, dimensioni file, classificazione e altro, poi passare subito al gruppo desiderato dall'elenco a destra.",
      points: [
        'Passare in qualsiasi momento tra le viste griglia, elenco, dettagli e mappa',
        'Schede e finestre multiple come in un browser: ogni scheda ricorda ricerca, ordinamento e layout',
        'Zoom nella vista dettagli, F11 per lo schermo intero, F5 per la presentazione',
      ],
      docsLabel: 'Finestra principale',
      shotAlts: ["Miniature raggruppate per classificazione con l'elenco dei gruppi a destra."],
    },
    'web-viewer': {
      title: 'Sfogliare anche da smartphone',
      lead: 'Avviare il Visualizzatore web e scansionare il codice QR per aprire la raccolta nel browser di smartphone o tablet. Non serve installare alcuna app.',
      points: [
        'Visualizza foto e video e leggi archivi compressi e PDF pagina per pagina',
        'Formati non supportati dai browser come HEIC, RAW, MKV e WMV vengono convertiti al momento',
        'Possono connettersi solo i dispositivi nella stessa rete locale. Sono disponibili PIN e HTTPS',
      ],
      docsLabel: 'Come funziona il Visualizzatore web',
      shotAlts: ['Il Visualizzatore web di MediaDeck aperto nel browser di uno smartphone.'],
    },
    tidy: {
      title: 'Tenere sempre in ordine la raccolta',
      lead: 'Trovare i file identici anche se hanno nomi diversi e intercettare spostamenti ed eliminazioni effettuati in Esplora file.',
      points: [
        'Rilevamento file duplicati raggruppa i file identici per spostare subito quelli superflui nel Cestino',
        'Spostamenti, ridenominazioni ed eliminazioni esterni vengono rilevati: si sceglie quali applicare',
        "Statistiche conta i file senza tag e senza classificazione; basta un clic per aprirne l'elenco",
      ],
      docsLabel: 'Come funzionano gli strumenti',
      shotAlts: [
        'La finestra Rilevamento file duplicati con gruppi di file identici.',
        'Un elenco di file aggiunti, spostati o eliminati al di fuori di MediaDeck.',
      ],
    },
  },
  featureTabs: {
    search: 'Ricerca',
    tags: 'Tag',
    map: 'Mappa',
    views: 'Viste',
  },
  moreTitle: 'Altre funzioni',
  moreLead: "Piccoli accorgimenti che rendono più semplice l'organizzazione quotidiana.",
  more: [
    {
      title: 'Aprire dalla miniatura',
      body: 'Riprodurre un video dal momento della miniatura o aprire un PDF o un archivio compresso alla pagina corrispondente. È possibile passare la posizione anche a programmi esterni.',
    },
    {
      title: 'Controlli video',
      body: 'Velocità di riproduzione, salto di 10 secondi, ripetizione A-B, tracce audio e sottotitoli, salvataggio fermo immagine.',
    },
    {
      title: 'Leggere archivi compressi',
      body: 'Sfogliare le immagini contenute in file ZIP, 7z e RAR con PageUp / PageDown senza estrarli.',
    },
    {
      title: 'Operazioni sui file',
      body: 'Rinominare con F2, spostare tra le cartelle aggiunte o spostare nel Cestino. Rinominando o spostando tra le cartelle aggiunte, classificazioni e tag vengono mantenuti.',
    },
    {
      title: 'Verso altre app',
      body: "Trascinare i file in Esplora file o altre app per copiarli, oppure copiare direttamente l'immagine o il percorso file.",
    },
    {
      title: 'Trascinare per aggiungere',
      body: "Trascinare file o cartelle per aggiungere la cartella alla raccolta e avviare l'analisi.",
    },
    {
      title: 'Scegliere le miniature',
      body: 'Impostare qualsiasi fotogramma di un video o pagina di un PDF come miniatura, oppure rigenerarle in blocco.',
    },
    {
      title: 'Scorciatoie da tastiera',
      body: 'Ctrl+F per cercare, Ctrl+T per una nuova scheda, Alt+← per tornare alla ricerca precedente e altro ancora.',
    },
    {
      title: "Aggiornamenti nell'app",
      body: "Sia la versione Microsoft Store sia la versione portabile si aggiornano direttamente dall'app quando esce una nuova versione.",
    },
  ],
  appearanceTitle: 'Perfettamente integrato in Windows',
  appearanceLead:
    'Design Fluent con temi chiaro e scuro che seguono le impostazioni di Windows, cinque colori principali tra cui scegliere e interfaccia disponibile in 11 lingue.',
  appearanceShotAlt: 'Finestre di MediaDeck con tema chiaro e tema scuro.',
  mediaTitle: 'File supportati',
  mediaLead: 'Foto, video, PDF e archivi compressi riuniti nella stessa raccolta.',
  mediaHead: { kind: 'Tipo', formats: 'Formati', note: 'Note' },
  media: [
    {
      kind: 'Immagini',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm e altri',
      note: 'Data acquisizione, fotocamera, coordinate e altri dati vengono letti automaticamente',
    },
    {
      kind: 'Video',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV e altri formati leggibili da FFmpeg',
      note: 'È possibile scegliere qualsiasi fotogramma come miniatura',
    },
    { kind: 'PDF', formats: 'PDF', note: 'Anteprima delle pagine e miniature' },
    {
      kind: 'Archivi compressi',
      formats: 'ZIP, 7z, RAR',
      note: "Un'immagine interna diventa la miniatura e le pagine si sfogliano senza estrarre l'archivio",
    },
  ],
  mediaNote:
    'WebP, PSD, i formati RAW delle fotocamere (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF e RW2), 7z e RAR sono inclusi per impostazione predefinita solo nelle nuove installazioni. Se si è aggiornato da una versione precedente o si desidera includere altri formati, aggiungere le relative estensioni in “Estensioni da analizzare” nelle Impostazioni.',
  specsTitle: 'Requisiti di sistema',
  specsLead: 'Installazione e utilizzo sono descritti nella documentazione.',
  specs: [
    {
      label: 'Sistema operativo',
      value: 'Windows 10 (1809) o successivo / Windows 11 (x64, ARM64)',
    },
    { label: 'Disponibile su', value: 'Microsoft Store o versione portabile (zip)' },
    {
      label: 'Lingue',
      value:
        'Giapponese, inglese, cinese semplificato, cinese tradizionale, coreano, tedesco, spagnolo, francese, portoghese brasiliano, russo e italiano',
    },
    { label: 'Licenza', value: 'Gratuito e open source (GNU GPL v3.0)' },
  ],
  creditTemplate:
    "Le foto e i video di esempio negli screenshot provengono da {commons} (licenze CC BY, CC BY-SA, CC0 o pubblico dominio). Autori e licenze sono indicati nell'{credits}.",
  creditLink: 'elenco dei crediti',
}

export default home
