---
title: Hauptfenster und Bedienung
description: 'Aufbau des Hauptfensters, Registerkarten und Fenster, die vier Ansichten sowie Öffnen, Kopieren, Umbenennen, Verschieben und Entfernen von Dateien.'
---

# Hauptfenster und Bedienung

## Aufbau des Hauptfensters

::: figure docs-main-window
alt: 'Hauptfenster von MediaDeck: links die Ordnerliste, in der Mitte das Raster der Miniaturansichten und rechts der Detailbereich'
items:
  - Registerkarten
  - Menu
  - 'Linker Bereich (Ordner, Alben, Tags)'
  - 'Symbolleiste (Suchfeld, Sortieren, Gruppieren, Filter)'
  - Viewer
  - Detailbereich
  - 'Statusleiste (Ansichtsumschalter, Größe der Miniaturansichten)'
:::

| Bereich            | Inhalt                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Titelleiste**    | Registerkarten, Hinweise **Dateiänderungen (N)** und **Update** (nur wenn verfügbar) sowie die Schaltfläche **Menu**                        |
| **Linker Bereich** | Listen für **Ordner**, **Alben** und **Tags**. Ihre Auswahl bestimmt den angezeigten Bereich                                                |
| **Symbolleiste**   | Suchfeld sowie **Sortieren**, **Gruppieren** und **Filter**                                                                                 |
| **Viewer**         | Suchergebnisse in Raster-, Listen-, Detail- oder Kartenansicht                                                                              |
| **Detailbereich**  | Informationen zu den ausgewählten Dateien, Bewertung, Beschreibung und Tags                                                                 |
| **Statusleiste**   | Elementanzahl und Suchdauer, Ansichtsumschalter, Größe der Miniaturansichten, **Ansicht** (Infos auf Miniaturansichten), Hintergrundaufgaben |

Die Trennlinien zwischen den Bereichen lassen sich ziehen, um die Breite anzupassen. Den linken Bereich und den Detailbereich können Sie über die Schaltfläche oben im jeweiligen Bereich oder mit <kbd>Strg</kbd>+<kbd>B</kbd> (linker Bereich) bzw. <kbd>Strg</kbd>+<kbd>Umschalt</kbd>+<kbd>B</kbd> (Detailbereich) ein- und ausblenden. Sind sie ausgeblendet, öffnen Sie sie über die Schaltflächen am Fensterrand. Sortieren, Gruppieren und Filter können in den Einstellungen unter **Benutzeroberfläche** &gt; **Symbolleiste** jeweils in den linken Bereich verschoben werden.

Unter **Menu** finden Sie Tag-Verwaltung, Ordnerverwaltung, Duplikatsuche, Statistik, Web-Viewer, Wartung, Einstellungen, Hilfe (Info zu MediaDeck, Lizenzinformationen, Feedback senden, Protokollkonsole) und Beenden.

## Registerkarten und Fenster

- <kbd>Strg</kbd>+<kbd>T</kbd> öffnet eine neue Registerkarte, <kbd>Strg</kbd>+<kbd>W</kbd> schließt sie. Eine neue Registerkarte übernimmt den Zustand der zuletzt verwendeten Registerkarte.
- Jede Registerkarte speichert eigene Suchbedingungen, Sortierung, Filter, Gruppierung, Ansicht, Bereichsbreiten sowie den Aufklappzustand der Bäume und stellt sie beim nächsten Start wieder her. Position und Größe des Fensters werden ebenfalls gespeichert und beim nächsten Start wiederhergestellt.
- Ziehen Sie Registerkarten per Drag & Drop, um ihre Reihenfolge zu ändern, sie in die Registerkartenleiste eines anderen Fensters zu verschieben oder sie aus dem Fenster herauszuziehen und in einem neuen Fenster zu lösen.
- Eine Registerkarte benennen Sie per Rechtsklick und **Registerkarte umbenennen**, per Doppelklick auf die Registerkarte oder mit <kbd>F2</kbd> bei ausgewählter Registerkarte um.
- Per Rechtsklick auf eine Registerkarte können Sie **Registerkarte umbenennen**, **Registerkarte in neues Fenster verschieben**, **Registerkarte in anderes Fenster verschieben** oder **Registerkarte schließen** wählen.
- Wenn Sie ein Fenster mit offenen Registerkarten schließen, können Sie diese in ein anderes Fenster verschieben oder schließen.
- Um versehentliches Schließen zu vermeiden, können Sie die Schließen-Schaltfläche in den Einstellungen unter **Benutzeroberfläche** &gt; **Registerkarten** ausblenden (Schließen bleibt über das Kontextmenü möglich).

## Die vier Ansichten

Wechseln Sie über die Schaltflächen in der Statusleiste.

| Ansicht     | Inhalt                                                                                                                      |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Raster**  | Miniaturansichten. Passen Sie die Größe in der Statusleiste an und blenden Sie über **Ansicht** Überlagerungen oder Infos ein |
| **Liste**   | Tabelle mit Dateiname, Auflösung, Größe, Erstelldatum und Bewertung                                                         |
| **Details** | Große Vorschau mit einem Filmstreifen darunter. Siehe [Detailviewer](/docs/viewer)                                          |
| **Karte**   | Dateien mit Standortdaten auf einer Karte. Siehe [Karte](/docs/map)                                                         |

Wenn Sie in der Rasteransicht kurz mit dem Mauszeiger über einem Video verweilen, startet eine stumme Vorschau ab der Position der Miniaturansicht. Bewegen Sie den Zeiger nach links oder rechts, um die Position zu ändern; verlassen Sie das Video, stoppt die Vorschau (in den Einstellungen unter **Benutzeroberfläche** &gt; **Videowiedergabe** abschaltbar).

Große Trefferlisten werden schrittweise geladen. Klicken Sie am Ende der Liste auf **Mehr laden**, um weitere Elemente anzuzeigen (die Anzahl lässt sich in den Einstellungen unter **Suche** ändern).

## Dateien öffnen

- Mit <kbd>Enter</kbd> oder Doppelklick öffnen Sie eine Datei mit dem Standardprogramm für den jeweiligen Medientyp. Ist keines festgelegt, verwendet Windows die zugeordnete App (Ordnergruppen öffnen ihren Ordner direkt in MediaDeck).
- Zum Ansehen innerhalb von MediaDeck wechseln Sie zur Ansicht [Details](/docs/viewer).
- Weitere unter [Externe Programme](/docs/settings) registrierte Apps erscheinen direkt im Kontextmenü als **Mit &lt;Toolname&gt; öffnen** (oder **Mit externem Programm öffnen**, wenn kein Toolname vergeben ist).
- **Ab Position der Miniaturansicht abspielen** (Videos) und **Ab Seite der Miniaturansicht anzeigen** (PDFs und Archive) öffnen die Datei direkt an der Stelle der Miniaturansicht.

## Dateivorgänge

Per Rechtsklick auf eine oder mehrere ausgewählte Dateien stehen folgende Aktionen zur Verfügung:

| Aktion                                          | Beschreibung                                                                                                                            |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Ordner öffnen**                               | Öffnet den Datei-Explorer mit ausgewählter Datei                                                                                        |
| **Dateipfad kopieren** / **Datei kopieren**     | Zum Einfügen in andere Apps                                                                                                             |
| **Bild kopieren**                               | Kopiert das Bild selbst in die Zwischenablage                                                                                           |
| **Umbenennen...** (<kbd>F2</kbd>)               | Benennt die Datei um. Bewertung und Tags bleiben erhalten                                                                               |
| **Verschieben nach...**                         | Wählen Sie einen Zielordner aus Ihren Bibliotheksordnern (nur innerhalb der Bibliothek)                                                 |
| **In den Papierkorb verschieben**               | Verschiebt die Datei in den Windows-Papierkorb. Die Datei lässt sich wiederherstellen, Tags und weitere Infos in MediaDeck gehen jedoch verloren |
| **Aus Bibliothek entfernen** (<kbd>Entf</kbd>)  | Entfernt die Datei aus der Bibliothek. Die Datei selbst bleibt erhalten                                                                 |

Außerdem gibt es **Zu Album hinzufügen**, **Nebeneinander vergleichen** (bei 2 bis 4 ausgewählten Bildern; siehe [Detailviewer](/docs/viewer)), **Miniaturansicht neu erstellen...**, **Nur Metadaten aktualisieren** und **Erneut analysieren**. Durch Ziehen in den Explorer oder andere Apps werden Dateien kopiert.

::: figure docs-context-menu
alt: Kontextmenü einer Datei
caption: Kontextmenü einer Datei
:::

## Dateien per Ablegen hinzufügen

Ziehen Sie Dateien oder Ordner aus dem Explorer auf den Viewer, um sie hinzuzufügen. Liegen sie außerhalb Ihrer Bibliotheksordner, fragt MediaDeck nach, ob der Ordner (bei einer Datei der enthaltende Ordner) zur Bibliothek hinzugefügt und gescannt werden soll.

## Zurück und Vorwärts

Jede Änderung der Suche wird im Verlauf gespeichert. Mit <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> oder den Zurück-/Vorwärts-Tasten Ihrer Maus wechseln Sie zwischen den Suchzuständen.
