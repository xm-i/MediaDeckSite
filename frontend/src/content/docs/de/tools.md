---
title: Tools
description: 'Duplikatsuche, Dateiänderungen überprüfen, Miniaturansichten auswählen und neu erstellen, Statistik sowie Wartung (Sicherungen und Wiederherstellung).'
---

# Tools

## Duplikatsuche

Über **Menu** &gt; **Duplikatsuche** finden Sie Dateien mit identischem Inhalt, selbst wenn sich ihre Namen unterscheiden.

1. Wählen Sie unter **Vergleichen nach** die Methode. **Erste 1 MB (schnell)** arbeitet zügiger, kann aber in seltenen Fällen unterschiedliche Dateien als gleich einstufen. **Gesamte Datei (genau)** ist exakt.
2. Klicken Sie auf **Suche starten**, um die Duplikatgruppen und den einsparbaren Speicherplatz anzuzeigen. Wenn Sie eine Gruppe auswählen, erscheinen die identischen Dateien als Karten nebeneinander mit Miniaturansicht und Angaben (Ordner, Auflösung, Änderungsdatum, Bewertung, Anzahl der Tags und Verwendungsanzahl). Farbig hinterlegte Zeilen zeigen das älteste Änderungsdatum, die höchste Bewertung, die meisten Tags und die höchste Verwendungsanzahl in der Gruppe als Hilfe bei der Entscheidung.
3. Auf jeder Karte können Sie die Datei öffnen, im Explorer anzeigen oder in den Papierkorb verschieben.

Die für den Vergleich genutzten Hashes werden im Hintergrund berechnet. Dateien, deren Hash-Berechnung noch nicht abgeschlossen ist, werden noch nicht berücksichtigt.

::: figure docs-duplicates
alt: Fenster der Duplikatsuche mit Gruppen identischer Dateien
:::

## Dateiänderungen überprüfen

Wenn Dateien außerhalb von MediaDeck (z. B. im Explorer) verschoben, umbenannt, gelöscht oder hinzugefügt werden, erscheint **Dateiänderungen (N)** in der Titelleiste. Ein Klick öffnet **Dateiänderungen überprüfen**.

- Über **Anzeigefilter** wechseln Sie zwischen Alle, Verschoben, Gelöscht, Umbenannt und Hinzugefügt.
- Wählen Sie je Eintrag **Übernehmen** (Bibliothek anpassen) oder **Ignorieren**. Mit **Alle angezeigten übernehmen** und **Alle angezeigten ignorieren** bearbeiten Sie alle auf einmal.
- Beim Übernehmen von Verschiebungen oder Umbenennungen bleiben Tags und Bewertungen erhalten.

::: figure docs-file-sync
alt: 'Fenster „Dateiänderungen überprüfen“ mit hinzugefügten, verschobenen und umbenannten Dateien'
:::

## Miniaturansicht auswählen

Klicken Sie mit der rechten Maustaste auf eine einzelne Datei und wählen Sie **Miniaturansicht neu erstellen...**, um **Miniaturansicht auswählen** zu öffnen.

- Videos: Zu einer Position springen und auf **Neu erstellen** klicken (<kbd>,</kbd> <kbd>.</kbd> = 1 Frame, <kbd>Umschalt</kbd>+<kbd>←</kbd> / <kbd>→</kbd> = 1 Sekunde)
- PDFs: Seitennummer angeben
- Archive: Ein enthaltenes Bild auswählen
- Ordnergruppen: Ein enthaltenes Element auswählen
- Für jeden Dateityp können Sie über **Anderes Bild auswählen...** ein beliebiges Bild verwenden

Prüfen Sie die neue Miniaturansicht und klicken Sie auf **Speichern**.

::: figure docs-thumbnail-picker
alt: 'Fenster „Miniaturansicht auswählen“ mit Videovorschau sowie aktueller und neuer Miniaturansicht'
:::

## Miniaturansichten neu erstellen

Wählen Sie mehrere Dateien aus und klicken Sie auf **Miniaturansicht neu erstellen...**, um **Miniaturansichten neu erstellen** zu öffnen.

- Legen Sie pro Medientyp fest, wie die Miniaturansichten erstellt werden (etwa Videoposition oder PDF-Seite).
- **Auf die gleiche Weise wie die aktuellen Miniaturansichten neu erstellen**: Erstellt jede Miniaturansicht aus derselben Videoposition, derselben PDF-Seite, demselben Archivbild oder demselben Element der Ordnergruppe wie bisher neu (praktisch nach einer Änderung der Größe). Miniaturansichten aus einer anderen Bilddatei werden übersprungen (in v1.2.0 oder früher erstellte Miniaturansichten werden jedoch selbst dann, wenn sie manuell gewählt oder aus einer anderen Bilddatei festgelegt wurden, automatisch mit derselben Standardmethode neu erstellt wie beim ersten Hinzufügen der Datei zur Bibliothek).
- **Dateien mit Lesefehlern erneut versuchen**: Versucht auch Dateien neu zu verarbeiten, die zuvor nicht gelesen werden konnten.

Die Verarbeitung läuft im Hintergrund weiter, auch wenn Sie das Fenster schließen. Den Fortschritt sehen Sie unter **Hintergrundaufgaben** in der Statusleiste; dort können Sie das Fenster auch wieder öffnen.

::: figure docs-bulk-thumbnail-picker
alt: 'Fenster „Miniaturansichten neu erstellen“: links die Zieldateien, rechts die Einstellungen nach Medientyp'
:::

## Statistik

**Menu** &gt; **Statistik** zeigt die Zusammensetzung Ihrer Bibliothek.

- **Noch nicht organisiert**: Anzahl der Dateien ohne Tags, ohne Bewertung und nicht gefundener Dateien
- **Anzahl und Größe nach Typ**
- **Anzahl nach Aufnahmejahr** (Dateien ohne Aufnahmedatum werden am Ende ebenfalls gezählt)
- **Tag-Verwendung (Top 30)**

Ein Klick auf einen Eintrag ersetzt die Suche in der aktuellen Registerkarte des Hauptfensters durch diese Bedingung („Kein Aufnahmedatum“ ist nicht anklickbar). Mit „Keine Tags“ listen Sie beispielsweise alle noch ungetaggten Dateien auf.

::: figure docs-statistics
alt: 'Fenster „Statistik“: Noch nicht organisiert, nach Typ, nach Aufnahmejahr und Tag-Verwendung'
:::

## Wartung

Unter **Menu** &gt; **Wartung** erstellen, verwalten und löschen Sie Sicherungen der Datenbank mit Ihren Tags, Bewertungen, Alben und mehr (Einstellungen, Miniaturansichten und Originaldateien sind nicht enthalten).

- **Jetzt sichern**: Erstellt im laufenden Betrieb eine Sicherung des aktuellen Datenbankstands.
- **Automatische Sicherungen**: Werden auch automatisch erstellt, bevor ein Update die Datenbankstruktur ändert oder bevor eine Sicherung wiederhergestellt wird. Sie werden nicht automatisch gelöscht; nicht mehr benötigte Sicherungen verschieben Sie über **Löschen** in den Papierkorb.
- **Wiederherstellen**: Klicken Sie bei einer Sicherung auf **Wiederherstellen** und bestätigen Sie den Dialog. MediaDeck startet neu und kehrt zu diesem Stand zurück. Zuvor wird die aktuelle Datenbank automatisch gesichert, sodass Sie später wieder zurückwechseln können (Sicherungen neuerer MediaDeck-Versionen lassen sich in älteren Versionen nicht wiederherstellen).

## Hintergrundaufgaben und Protokolle

- Unter **Hintergrundaufgaben** in der Statusleiste sehen Sie den Fortschritt beim Hinzufügen von Dateien, Aktualisieren von Metadaten, Berechnen von Hashes, massenweisen Neuerstellen von Miniaturansichten und mehr.
- Wurden Fehler protokolliert, erscheint ihre Anzahl in der Statusleiste. Ein Klick öffnet die **Protokollkonsole** (auch erreichbar über **Menu** &gt; **Hilfe**). In der Protokollkonsole kopieren Sie ausgewählte Zeilen mit <kbd>Strg</kbd>+<kbd>C</kbd>.
