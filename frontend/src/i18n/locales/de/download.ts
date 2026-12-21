import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Download',
  lead: 'MediaDeck ist kostenlos. Es gibt eine Microsoft Store-Version und eine portable Version (ZIP) mit identischem Funktionsumfang.',
  latest: (version, date) => `Aktuelle Version ${version} (veröffentlicht am ${date})`,
  changelog: 'Versionsverlauf',
  storeTitle: 'Microsoft Store-Version',
  storeRecommended: 'Empfohlen',
  storeButton: 'Im Microsoft Store herunterladen',
  storePoints: [
    'Einfach über den Store installieren und sofort starten',
    'Updates über den Store oder über den Update-Hinweis in der App',
    'Deinstallation über Windows-„Einstellungen“ → „Apps“',
  ],
  portableTitle: 'Portable Version (ZIP)',
  portableX64: 'Für x64 herunterladen',
  portableArm64: 'Für ARM64 herunterladen',
  archHint:
    'Die meisten PCs benötigen die x64-Version. Wählen Sie ARM64 für PCs mit ARM-Prozessor, etwa Snapdragon.',
  portablePoints: [
    'Keine Installation erforderlich. ZIP entpacken und MediaDeck.exe starten',
    'Bei neuen Versionen informiert die App und aktualisiert sich direkt',
    'Mit der Startoption --base legen Sie fest, wo die Bibliothek (Einstellungen, Datenbank, Miniaturansichten) gespeichert wird',
  ],
  smartScreenTitle: 'Wenn „Der Computer wurde durch Windows geschützt“ erscheint',
  smartScreenBody:
    'Da die portable Version nicht codesigniert ist, kann Microsoft Defender SmartScreen beim ersten Start eine Warnung anzeigen.',
  smartScreenSteps: [
    'Klicken Sie auf „Weitere Informationen“',
    'Klicken Sie auf „Trotzdem ausführen“',
  ],
  requirementsTitle: 'Systemanforderungen',
  requirements: [
    { label: 'Betriebssystem', value: 'Windows 10 Version 1809 oder höher / Windows 11' },
    { label: 'CPU', value: 'x64 oder ARM64' },
    { label: 'Sprachen', value: '11 Sprachen (in der App umschaltbar oder gemäß Betriebssystem)' },
    { label: 'Preis', value: 'Kostenlos (Open Source unter der GNU GPL v3.0)' },
  ],
  sourceTitle: 'Quellcode',
  sourceBody:
    'Der Quellcode ist auf GitHub verfügbar. Den Stand jeder Version finden Sie über das jeweilige Release-Tag.',
  sourceLink: 'GitHub-Repository',
  olderLink: 'Ältere Releases',
}

export default download
