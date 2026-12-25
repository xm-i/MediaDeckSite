---
title: Erste Schritte
description: 'Überblick über MediaDeck, Systemanforderungen, Installation, Hinzufügen von Ordnern, unterstützte Dateien und Speicherort der Bibliothek.'
---

# Erste Schritte

MediaDeck ist eine Windows-App, mit der Sie Fotos, Videos, PDFs und Archive auf Ihrem PC durch einfaches Hinzufügen der entsprechenden Ordner in einer durchsuchbaren Bibliothek zusammenfassen und organisieren können. Ihre Dateien werden weder verschoben noch kopiert oder hochgeladen, und auch die Bibliothek (Datenbank und Miniaturansichten) bleibt auf Ihrem PC.

## Systemanforderungen

- Windows 10 Version 1809 oder höher oder Windows 11
- x64 oder ARM64
- Anzeigesprachen: Japanisch, Englisch, Chinesisch (vereinfacht), Chinesisch (traditionell), Koreanisch, Deutsch, Spanisch, Französisch, brasilianisches Portugiesisch, Russisch, Italienisch

## Installation

Wählen Sie eine der beiden Varianten. Beide bieten denselben Funktionsumfang und lassen sich direkt in der App aktualisieren.

- **Microsoft Store-Version (empfohlen)**: Installieren Sie MediaDeck aus dem [Microsoft Store](https://apps.microsoft.com/detail/9p4g7d3p2xm4).
- **Portable Version**: Laden Sie die ZIP-Datei von der [Download](/download)-Seite herunter, entpacken Sie sie an einen beliebigen Ort und starten Sie `MediaDeck.exe`. Beim ersten Start kann eine SmartScreen-Warnung erscheinen („Weitere Informationen“ → „Trotzdem ausführen“).

## Erste Ordner hinzufügen

1. Öffnen Sie rechts in der Titelleiste **Menu** und wählen Sie **Ordnerverwaltung**.
2. Klicken Sie auf **Hinzufügen** und wählen Sie einen Ordner mit Ihren Fotos oder Videos aus.
3. Der Scan startet im Hintergrund. Den Fortschritt sehen Sie in der Statusleiste unter „Hintergrundaufgaben“, und Dateien erscheinen in der Liste, sobald sie hinzugefügt wurden.

Sobald Ihre Ordner hinzugefügt sind, können Sie im Suchfeld suchen oder im Detailbereich Tags vergeben. Lesen Sie als Nächstes [Hauptfenster und Bedienung](/docs/basic-operations).

::: figure docs-folder-manager
alt: 'Fenster der Ordnerverwaltung mit der Liste der hinzugefügten Ordner und Ordnereinstellungen'
items:
  - Hinzufügen
  - Alle scannen
  - 'Ordnereinstellungen (Unterordner gruppieren, Beim Start automatisch scannen)'
:::

## Unterstützte Dateien

| Typ          | Formate                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| **Bilder**   | JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm und weitere |
| **Videos**   | MP4, MKV, AVI, MOV, WebM, WMV und weitere Formate, die FFmpeg lesen kann                                         |
| **PDF**      | Seitenvorschau und Miniaturansichten                                                                             |
| **Archive**  | ZIP, 7z, RAR (ein enthaltenes Bild dient als Miniaturansicht; Seiten lassen sich in der Detailansicht blättern)  |

::: note
WebP, PSD, Kamera-RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z und RAR sind nur bei Neuinstallationen standardmäßig enthalten. Wenn Sie von einer älteren Version aktualisiert haben oder weitere Formate (z. B. ICO, PCX oder Netpbm) scannen möchten, fügen Sie die entsprechenden Erweiterungen in den Einstellungen unter **Scannen** &gt; **Zu scannende Dateierweiterungen** hinzu.
:::

## Speicherort der Bibliothek

Den Ordner mit Einstellungen, Statusdateien, Miniaturansichten und Datenbank öffnen Sie über **Datenordner öffnen** in den Einstellungen unter **Umgebung** &gt; **Daten** (Standard bei der portablen Version ist `%AppData%\MediaDeck`; die Microsoft Store-Version speichert sie im Store-App-Datenordner).

Wenn Sie die Bibliothek bei der portablen Version an einem anderen Ort ablegen möchten, geben Sie beim Start mit `--base` einen Ordner an (`--base=<Pfad>` und `/base:<Pfad>` funktionieren ebenfalls).

`MediaDeck.exe --base C:\MediaDeckData`
