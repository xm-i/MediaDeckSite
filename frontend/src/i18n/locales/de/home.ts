import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: 'Zehntausende Fotos und Videos mit Tags und Bedingungen sofort finden.',
  heroLead:
    'MediaDeck ist eine kostenlose Medienverwaltung für Windows. Fügen Sie einfach die Ordner hinzu, in denen Ihre Fotos, Videos, PDFs und Archive bereits liegen, und sie werden zu einer durchsuchbaren Bibliothek mit Tags und Kartenansicht, ohne dass etwas verschoben oder kopiert wird.',
  heroMeta: 'Ab Windows 10 (1809) · Kostenlos · Open Source (GNU GPL v3.0) · 11 Sprachen',
  heroPreviewThemeLabel: 'Vorschau-Design',
  heroThemeLight: 'Hell',
  heroThemeDark: 'Dunkel',
  download: 'Download',
  readDocs: 'Dokumentation lesen',
  heroShotAlt:
    'Hauptfenster von MediaDeck: links die Ordnerliste, in der Mitte die Foto-Miniaturansichten und rechts Details und Tags der ausgewählten Datei.',
  featuresTitle: 'Funktionen',
  featuresLead:
    'Sie können bereits während des Ladens stöbern, suchen und Tags vergeben, sodass selbst Bibliotheken mit Zehntausenden Elementen keine Wartezeiten erzeugen. Ihre Dateien bleiben in Ihren Ordnern, und die Bibliothek (Datenbank und Miniaturansichten) bleibt auf Ihrem PC.',
  showcases: {
    search: {
      title: 'Suchen, wie Sie denken',
      lead: 'Kombinieren Sie Tags, Ordner, Alben und Stichwörter direkt im Suchfeld.',
      points: [
        'Bedingungen in einer Zeile werden mit AND verknüpft; weitere Zeilen über „+ OR“ mit OR',
        'Per Rechtsklick auf ein Element oder mit -Stichwort ausschließen',
        'Mit prop. Auflösung, Bewertung, Dateigröße, Aufnahmedatum, Dauer und mehr vergleichen',
        'Häufig genutzte Suchen als intelligentes Album speichern, das bei jedem Öffnen aktuelle Ergebnisse zeigt',
        'Sortierungen und Filter als Voreinstellungen speichern und mit einem Klick wechseln',
      ],
      docsLabel: 'So funktioniert die Suche',
      shotAlts: [
        'Zwei Zeilen im Suchfeld mit dem Tag waterfalls und dem Stichwort japan; darunter werden alle Fotos aufgelistet, die auf eine der beiden Bedingungen zutreffen.',
      ],
    },
    tags: {
      title: 'Tags, die Schreibvarianten verstehen',
      lead: 'Geben Sie einem Tag eine Aussprache und Aliase, sodass „Mt. Fuji“, „Fujisan“ und „富士山“ denselben Tag finden.',
      points: [
        'Tags in Kategorien ordnen und verschachteln (Tier > Katze). Eine Suche nach dem übergeordneten Tag findet auch Dateien mit untergeordneten Tags',
        'Mehrere Dateien gleichzeitig taggen, mit Vorschlägen während der Eingabe',
        'Bewertungen und Beschreibungen hinzufügen und danach suchen, nach Bewertung auch sortieren',
      ],
      docsLabel: 'So funktionieren Tags',
      shotAlts: [
        'Der Tag Mt. Fuji wird in der Tag-Verwaltung bearbeitet, mit einem übergeordneten Tag und zwei Aliasen mit Aussprache.',
      ],
    },
    map: {
      title: 'Sehen, wo Ihre Fotos entstanden sind',
      lead: 'Standortdaten werden aus Ihren Fotos gelesen und auf einer Karte dargestellt.',
      points: [
        'Nahe beieinander liegende Fotos werden gruppiert und beim Vergrößern aufgeteilt',
        'Mit „Diesen Bereich auflisten“ werden nur die Fotos im aktuellen Kartenausschnitt angezeigt',
        'Für Fotos ohne Standortdaten legen Sie den Ort per Rechtsklick auf die Karte fest. Er wird nur in der Bibliothek gespeichert; Ihre Dateien bleiben unverändert',
      ],
      docsLabel: 'So funktioniert die Karte',
      shotAlts: [
        'Fotomarkierungen auf der Karte mit der jeweiligen Anzahl sowie oben rechts die Schaltfläche „List items in this area“.',
      ],
    },
    views: {
      title: 'Große Bibliotheken überblicken',
      lead: 'Gruppieren Sie nach Datum, Ordner, Auflösung, Größe, Bewertung und mehr, und springen Sie über die Liste rechts direkt zu jeder Gruppe.',
      points: [
        'Jederzeit zwischen Raster-, Listen-, Detail- und Kartenansicht wechseln',
        'Registerkarten und mehrere Fenster wie im Browser. Jede Registerkarte merkt sich Suche, Sortierung und Layout',
        'In der Detailansicht zoomen, mit F11 in den Vollbildmodus und mit F5 eine Diashow starten',
      ],
      docsLabel: 'Hauptfenster und Bedienung',
      shotAlts: [
        'Nach Bewertung gruppierte Miniaturansichten mit der Gruppenliste auf der rechten Seite.',
      ],
    },
    'web-viewer': {
      title: 'Auch vom Smartphone aus ansehen',
      lead: 'Starten Sie den Web-Viewer und scannen Sie den QR-Code, um Ihre Bibliothek im Browser eines Smartphones oder Tablets zu öffnen. Es muss keine App installiert werden.',
      points: [
        'Fotos und Videos ansehen, Archive und PDFs Seite für Seite lesen',
        'Formate, die Browser nicht darstellen können, etwa HEIC, RAW, MKV und WMV, werden direkt umgewandelt',
        'Nur Geräte im selben lokalen Netzwerk können sich verbinden. PIN und HTTPS sind verfügbar',
      ],
      docsLabel: 'So funktioniert der Web-Viewer',
      shotAlts: ['Der MediaDeck Web-Viewer in einem Smartphone-Browser.'],
    },
    tidy: {
      title: 'Ordnung in der Bibliothek halten',
      lead: 'Finden Sie identische Dateien selbst bei unterschiedlichen Namen, und erkennen Sie Dateien, die im Explorer verschoben oder gelöscht wurden.',
      points: [
        'Die Duplikatsuche fasst identische Dateien in Gruppen zusammen, damit Sie überflüssige Kopien in den Papierkorb verschieben können',
        'Änderungen von außerhalb (Verschieben, Umbenennen, Löschen) werden erkannt, und Sie wählen aus, welche übernommen werden',
        'Die Statistik zählt Dateien ohne Tags oder Bewertung; per Klick wechseln Sie direkt zur passenden Liste',
      ],
      docsLabel: 'So funktionieren die Tools',
      shotAlts: [
        'Die Duplikatsuche mit Gruppen identischer Dateien.',
        'Eine Liste von Dateien, die außerhalb von MediaDeck hinzugefügt, verschoben oder gelöscht wurden.',
      ],
    },
  },
  featureTabs: {
    search: 'Suche',
    tags: 'Tags',
    map: 'Karte',
    views: 'Ansichten',
  },
  moreTitle: 'Weitere Funktionen',
  moreLead: 'Kleine Helfer, die das tägliche Organisieren erleichtern.',
  more: [
    {
      title: 'Ab der Miniaturansicht starten',
      body: 'Videos ab dem Moment der Miniaturansicht abspielen oder PDFs und Archive auf der entsprechenden Seite öffnen. Die Position lässt sich auch an externe Programme übergeben.',
    },
    {
      title: 'Videosteuerung',
      body: 'Wiedergabegeschwindigkeit, 10-Sekunden-Sprünge, A-B-Wiederholung, Audio- und Untertitelspuren sowie Standbilder speichern.',
    },
    {
      title: 'Archive durchblättern',
      body: 'Bilder in ZIP-, 7z- und RAR-Dateien ohne Entpacken mit PageUp / PageDown durchblättern.',
    },
    {
      title: 'Dateivorgänge',
      body: 'Mit F2 umbenennen, innerhalb der Bibliotheksordner verschieben oder in den Papierkorb verschieben. Beim Umbenennen und beim Verschieben innerhalb der Bibliotheksordner bleiben Bewertungen und Tags erhalten.',
    },
    {
      title: 'In andere Apps',
      body: 'Dateien per Drag & Drop in den Explorer oder andere Apps kopieren, oder Bild bzw. Dateipfad direkt kopieren.',
    },
    {
      title: 'Per Ablegen hinzufügen',
      body: 'Ziehen Sie Dateien oder Ordner ins Fenster, um den zugehörigen Ordner zur Bibliothek hinzuzufügen und zu scannen.',
    },
    {
      title: 'Miniaturansichten wählen',
      body: 'Beliebigen Frame eines Videos oder eine Seite eines PDFs als Miniaturansicht festlegen oder Miniaturansichten in einem Durchgang neu erstellen.',
    },
    {
      title: 'Tastenkombinationen',
      body: 'Strg+F zum Suchen, Strg+T für eine neue Registerkarte, Alt+← für die vorherige Suche und mehr.',
    },
    {
      title: 'Updates direkt in der App',
      body: 'Sowohl die Microsoft Store-Version als auch die portable Version aktualisieren sich bei neuen Versionen direkt aus der App.',
    },
  ],
  appearanceTitle: 'Passt nahtlos zu Windows',
  appearanceLead:
    'Fluent Design mit hellem und dunklem Design passend zur Windows-Einstellung, fünf Akzentfarben zur Auswahl und einer Benutzeroberfläche in 11 Sprachen.',
  appearanceShotAlt: 'MediaDeck-Fenster im hellen und dunklen Design.',
  mediaTitle: 'Unterstützte Dateien',
  mediaLead: 'Fotos, Videos, PDFs und Archive in einer gemeinsamen Bibliothek.',
  mediaHead: { kind: 'Typ', formats: 'Formate', note: 'Hinweise' },
  media: [
    {
      kind: 'Bilder',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm und weitere',
      note: 'Aufnahmedatum, Kamera, Standortdaten und mehr werden automatisch ausgelesen',
    },
    {
      kind: 'Videos',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV und weitere Formate, die FFmpeg lesen kann',
      note: 'Beliebigen Frame als Miniaturansicht festlegen',
    },
    { kind: 'PDF', formats: 'PDF', note: 'Seitenvorschau und Miniaturansichten' },
    {
      kind: 'Archive',
      formats: 'ZIP, 7z, RAR',
      note: 'Ein enthaltenes Bild dient als Miniaturansicht; Seiten lassen sich ohne Entpacken umblättern',
    },
  ],
  mediaNote:
    'WebP, PSD, Kamera-RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z und RAR sind bei Neuinstallationen standardmäßig enthalten. Wenn Sie von einer älteren Version aktualisiert haben oder weitere Formate scannen möchten, fügen Sie deren Erweiterungen in den Einstellungen unter „Zu scannende Dateierweiterungen“ hinzu.',
  specsTitle: 'Systemanforderungen',
  specsLead: 'Installation und Verwendung sind in der Dokumentation beschrieben.',
  specs: [
    { label: 'Betriebssystem', value: 'Ab Windows 10 (1809) / Windows 11 (x64, ARM64)' },
    { label: 'Bezugsquelle', value: 'Microsoft Store oder portable Version (ZIP)' },
    {
      label: 'Sprachen',
      value:
        'Japanisch, Englisch, Chinesisch (vereinfacht), Chinesisch (traditionell), Koreanisch, Deutsch, Spanisch, Französisch, brasilianisches Portugiesisch, Russisch, Italienisch',
    },
    { label: 'Lizenz', value: 'Kostenlos und Open Source (GNU GPL v3.0)' },
  ],
  creditTemplate:
    'Die Beispielfotos und -videos in den Screenshots stammen von {commons} (CC BY, CC BY-SA, CC0 oder gemeinfrei). Urheber und Lizenzen finden Sie in der {credits}.',
  creditLink: 'Urheber- und Lizenzliste',
}

export default home
