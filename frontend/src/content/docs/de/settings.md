---
title: Einstellungen
description: 'Alle Seiten des Einstellungsfensters und Änderung des Speicherorts Ihrer Bibliothek.'
---

# Einstellungen

Öffnen Sie das Fenster über **Menu** &gt; **Einstellungen / Settings**. Änderungen werden sofort gespeichert.

## Umgebung

::: figure docs-settings
alt: 'Seite „Umgebung“ im Einstellungsfenster mit Design, Akzentfarbe und Hintergrundeffekt'
:::

- **Design**: Systemeinstellung verwenden, Helles Design oder Dunkles Design
- **Akzentfarbe**: Windows-Einstellung verwenden, Gedämpftes Blau, Schiefergrau, Salbeigrün oder Sanftes Indigo. Wird für Auswahlmarkierungen und primäre Schaltflächen genutzt
- **Hintergrundeffekt**: Transparenzeffekt für Fenster (Mica oder Acrylic)
- **Datenordner öffnen**: Öffnet den Ordner, in dem Einstellungen und Datenbank gespeichert sind
- **Automatisch nach Updates suchen**: Prüft beim Start und im Betrieb alle 6 Stunden auf neue Versionen und informiert per Benachrichtigung sowie über eine Schaltfläche in der Titelleiste. Updates lassen sich direkt in der App ausführen

## Benutzeroberfläche

- **Schließen-Schaltfläche auf Registerkarten anzeigen**: Deaktivieren Sie die Option, um versehentliches Schließen zu verhindern
- **Sortierung** / **Gruppierung** / **Filter** **in der Symbolleiste anzeigen**: Deaktivierte Elemente erscheinen im linken Bereich
- **An der letzten Position fortsetzen** (**Videowiedergabe**): Merkt sich bei Videos ab 5 Minuten die letzte Position und setzt die Wiedergabe beim nächsten Öffnen dort fort (kürzere Videos oder fast bis zum Ende gesehene Videos starten von vorn). Wenn deaktiviert, starten Videos immer von Anfang an und Positionen werden nicht gespeichert
- **Videovorschau beim Zeigen mit der Maus** (**Videowiedergabe**): Verweilen Sie in der Rasteransicht kurz auf einem Video, startet eine stumme Vorschau ab der Miniaturansichtsposition. Seitliches Bewegen ändert die Position, Verlassen stoppt die Vorschau
- **Nach dem Bewerten zur nächsten Datei wechseln** (**Bewertung**): Wechselt im Detailviewer und im Vollbildmodus nach einer Bewertung per Zifferntaste automatisch zur nächsten Datei (nicht während einer Diashow)

## Sprache und Region / Language

Wählen Sie unter **Anzeigesprache / Display language** den Systemstandard oder eine der 11 Sprachen. Die Änderung wird nach einem Neustart der App wirksam.

## Scannen

Unter **Zu scannende Dateierweiterungen** verwalten Sie die Erweiterungen und Medientypen, die gescannt werden. Über **Erweiterung hinzufügen** fügen Sie eine Erweiterung (z. B. `.mp4`) samt Medientyp hinzu.

## Miniaturansichten

- **Größe kleiner Miniaturansichten (px)**: Länge der längeren Seite von Miniaturansichten in Listen- und Rasteransicht
- **Große Miniaturansichten erstellen (außer Bildern)**: Erstellt zusätzlich hochauflösende Miniaturansichten für Videos, PDFs, Archive und mehr (bei Bildern wird immer die Originaldatei verwendet)
- **Größe großer Miniaturansichten (px)**

Änderungen gelten für künftig erstellte Miniaturansichten. Bereits vorhandene erstellen Sie unter [Miniaturansichten neu erstellen](/docs/tools) neu.

## Suche

- **Anzahl beim ersten Laden**: Wie viele Elemente zunächst geladen werden
- **Anzahl beim Nachladen**: Wie viele Elemente danach jeweils zusätzlich geladen werden
- **Maximale Anzahl**: Maximale Anzahl angezeigter Elemente

## Externe Programme

Über **Programm hinzufügen** registrieren Sie Apps, mit denen Dateien eines Medientyps geöffnet werden (z. B. Videos mit VLC).

- **Toolname** und **Pfad**: Anzeigename und ausführbare Datei
- **Argumente**: Wenn leer, wird automatisch `"{path}"` übergeben
- **Argumente mit Position**: Für „Ab Position der Miniaturansicht öffnen“ und „Ab Seite der Miniaturansicht öffnen“
- **Standard**: Wenn aktiviert, öffnet diese App den jeweiligen Medientyp standardmäßig

| Platzhalter   | Beschreibung                                                                                         |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `{path}`      | Vollständiger Dateipfad (automatisch in doppelte Anführungszeichen gesetzt)                          |
| `{dir}`       | Pfad des übergeordneten Ordners (automatisch in doppelte Anführungszeichen gesetzt)                  |
| `{name}`      | Dateiname mit Erweiterung (z. B. photo.jpg)                                                          |
| `{namenoext}` | Dateiname ohne Erweiterung (z. B. photo)                                                             |
| `{ext}`       | Dateierweiterung mit Punkt (z. B. .jpg)                                                              |
| `{seconds}`   | Startposition der Wiedergabe in Sekunden (z. B. 83.5) *nur Argumente mit Position                    |
| `{ms}`        | Startposition der Wiedergabe in Millisekunden (z. B. 83500) *nur Argumente mit Position              |
| `{time}`      | Startposition als Stunden:Minuten:Sekunden (z. B. 00:01:23.500) *nur Argumente mit Position          |
| `{page}`      | Nummer der Startseite, ab 1 gezählt (z. B. 12) *nur Argumente mit Position                           |

## Speicherort der Bibliothek ändern

Den Ordner für Einstellungen, Statusdateien, Miniaturansichten und Datenbank öffnen Sie über **Datenordner öffnen** in den Einstellungen unter **Umgebung** &gt; **Daten** (Standard bei der portablen Version ist `%AppData%\MediaDeck`; die Microsoft Store-Version nutzt den Store-App-Datenordner). In der portablen Version starten Sie MediaDeck mit `--base`, um einen anderen Ordner zu verwenden.

`MediaDeck.exe --base C:\MediaDeckData`
