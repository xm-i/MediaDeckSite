---
title: Tools
description: 'Duplikatsuche, Dateiänderungen überprüfen, Miniaturansichten auswählen und neu erstellen sowie Statistik.'
---

# Tools

## Duplikatsuche

Über **Menu** &gt; **Duplikatsuche** finden Sie Dateien mit identischem Inhalt, selbst wenn sich ihre Namen unterscheiden.

1. Wählen Sie unter **Vergleichen nach** die Methode. **Erste 1 MB (schnell)** arbeitet zügiger, kann aber in seltenen Fällen unterschiedliche Dateien als gleich einstufen. **Gesamte Datei (genau)** ist exakt.
2. Klicken Sie auf **Suche starten**, um die Duplikatgruppen und den einsparbaren Speicherplatz anzuzeigen.
3. Nicht benötigte Kopien können Sie direkt in den Papierkorb verschieben.

Die für den Vergleich genutzten Hashes werden im Hintergrund berechnet. Dateien ohne berechneten Hash werden noch nicht berücksichtigt.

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
- **Auf die gleiche Weise wie die aktuellen Miniaturansichten neu erstellen**: Nutzt denselben Frame, dieselbe Seite oder dasselbe Bild wie bisher (praktisch nach einer Änderung der Größe).
- **Dateien mit Lesefehlern erneut versuchen**: Versucht auch Dateien neu zu verarbeiten, die zuvor nicht gelesen werden konnten.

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

## Hintergrundaufgaben und Protokolle

- Unter **Hintergrundaufgaben** in der Statusleiste sehen Sie den Fortschritt beim Hinzufügen von Dateien, Aktualisieren von Metadaten, Berechnen von Hashes und mehr.
- Wurden Fehler protokolliert, erscheint ihre Anzahl in der Statusleiste. Ein Klick öffnet die **Protokollkonsole** (auch erreichbar über **Menu** &gt; **Hilfe**).
