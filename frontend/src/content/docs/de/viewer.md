---
title: Detailviewer
description: 'Zoom, Vollbildmodus, Diashow, Videosteuerung und Fortsetzen der Wiedergabe, Umblättern in PDFs und Archiven, Nebeneinander vergleichen sowie Öffnen in externen Programmen.'
---

# Detailviewer

Wechseln Sie in der Statusleiste zu **Details**, um die ausgewählte Datei groß anzuzeigen. Darunter erscheint eine Reihe von Miniaturansichten (Filmstreifen).

## Grundlagen

::: figure docs-detail-viewer
alt: Detailansicht mit großer Vorschau und dem Filmstreifen darunter
items:
  - Vorschau
  - Filmstreifen
  - Diashow
:::

- Mit <kbd>←</kbd> / <kbd>→</kbd> wechseln Sie zur vorherigen oder nächsten Datei.
- Über einem Bild zoomen Sie mit dem Mausrad und verschieben den Ausschnitt bei Vergrößerung per Ziehen. Ein Doppelklick schaltet zwischen Gesamtansicht und Originalgröße (bzw. 2-fach, wenn das Bild kleiner als der Bereich ist) um. Über dem Filmstreifen scrollen Sie mit dem Mausrad durch die Miniaturansichten.
- Mit <kbd>F11</kbd> öffnen Sie die Vorschau im Vollbildmodus (Seitenleiste und Suchfeld werden ausgeblendet). Mit <kbd>F11</kbd> oder <kbd>Esc</kbd> kehren Sie zurück.

## Diashow

Klicken Sie auf die Schaltfläche für die Diashow oder drücken Sie <kbd>F5</kbd>, um eine Diashow im Vollbildmodus ab der aktuellen Datei zu starten.

- Bewegen Sie die Maus, um die Steuerleiste einzublenden. Dort legen Sie Intervall (Sekunden) und zufällige Reihenfolge fest; die Einstellungen bleiben gespeichert.
- Mit <kbd>Leertaste</kbd> halten Sie die Diashow an oder setzen sie fort; mit <kbd>Esc</kbd> beenden Sie sie.

## Videos

Die Steuerleiste unter einem Video enthält die wichtigsten Schaltflächen.

| Steuerung                                          | Hinweise                                                                           |
| -------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Wiedergabe / Pause**                             |                                                                                    |
| **Von Anfang an abspielen**                        | Startet von vorn, auch wenn eine Fortsetzungsposition gespeichert ist              |
| **10 Sekunden zurück** / **10 Sekunden vor**       | <kbd>Umschalt</kbd>+<kbd>←</kbd> / <kbd>Umschalt</kbd>+<kbd>→</kbd> springen 5 Sek. |
| **Wiedergabegeschwindigkeit** / **Stummschalten**  | Lautstärke und Stummschaltung werden für das nächste Video übernommen              |

Bei Videos ab 5 Minuten merkt sich MediaDeck die letzte Position und setzt die Wiedergabe beim nächsten Öffnen dort fort (Videos, die in den ersten 10 Sekunden oder kurz vor dem Ende gestoppt wurden, beginnen von vorn). Die Position wird mit dem Web-Viewer geteilt und lässt sich in den Einstellungen unter **Benutzeroberfläche** &gt; **Videowiedergabe** deaktivieren.

Unter **Weitere Optionen** (...) finden Sie:

::: figure docs-video-controls
alt: 'Videosteuerleiste und Menü „Weitere Optionen“'
:::

- **Endlosschleife** und A-B-Wiederholung (**Punkt A setzen** / **Punkt B setzen**)
- **Audiospur** und **Untertitel**
- **Aktuellen Frame als Miniaturansicht festlegen**
- **Standbild speichern** (als PNG im Ordner `Bilder\MediaDeck`)

## PDFs und Archive

- Seiten aus PDF-Dateien sowie Bilder in ZIP-, 7z- und RAR-Archiven lassen sich einzeln durchblättern. Nutzen Sie <kbd>PageUp</kbd> / <kbd>PageDown</kbd> oder das Mausrad (<kbd>←</kbd> / <kbd>→</kbd> wechseln weiterhin zwischen Dateien). Unten rechts wird die aktuelle Seitenzahl angezeigt.
- Mit **Ab Seite der Miniaturansicht anzeigen** im Kontextmenü öffnen Sie die Datei direkt auf der Seite der Miniaturansicht.

## Nebeneinander vergleichen

Wählen Sie in der Raster- oder Listenansicht 2 bis 4 Bilder aus, öffnen Sie das Kontextmenü und wählen Sie **Nebeneinander vergleichen**, um sie direkt gegenüberzustellen.

- Unter jedem Bild stehen Dateiname, Auflösung, Dateigröße, Bewertung und Aufnahmedatum; die größte Auflösung und die größte Dateigröße sind hervorgehoben.
- Standardmäßig ist **Zoom und Position synchronisieren** aktiviert: Beim Zoomen (Mausrad oder Doppelklick) oder Ziehen eines Bildes bewegen sich die übrigen Bilder mit. Schalten Sie die Option aus, um Bilder einzeln zu verschieben; beim erneuten Aktivieren bleibt der Versatz erhalten.
- Klicken Sie auf ein Bild oder drücken Sie <kbd>←</kbd> / <kbd>→</kbd>, um das aktive Bild zu wechseln. Mit den Zifferntasten (<kbd>1</kbd>–<kbd>5</kbd>, <kbd>0</kbd>) vergeben Sie Bewertungen, und im Detailbereich bearbeiten Sie Tags und Beschreibung.
- Mit **Aus dem Vergleich entfernen** schließen Sie Kandidaten einzeln aus (die Datei selbst wird nicht gelöscht). Entfernen Sie auch das letzte Bild oder drücken Sie <kbd>Esc</kbd> bzw. oben rechts auf **Schließen**, um den Vergleich zu beenden.

## Mit externen Programmen öffnen

Sie können Dateien auch in Apps öffnen, die unter **Externe Programme** in den Einstellungen registriert sind. Bei Apps mit **Argumente mit Position** öffnen Sie über **Mit &lt;Toolname&gt; ab Position der Miniaturansicht öffnen** bzw. **Mit &lt;Toolname&gt; ab Seite der Miniaturansicht öffnen** (oder „Mit externem Programm ...“, wenn kein Toolname vergeben ist) ein Video ab der entsprechenden Stelle oder ein PDF bzw. Archiv auf der passenden Seite (siehe [Einstellungen](/docs/settings)).
