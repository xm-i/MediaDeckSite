---
title: Detailviewer
description: 'Zoom, Vollbildmodus, Diashow, Videosteuerung, Umblättern in PDFs und Archiven sowie Öffnen in externen Programmen.'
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
- Über einem Bild zoomen Sie mit dem Mausrad; über dem Filmstreifen wechseln Sie zwischen Dateien.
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
| **10 Sekunden zurück** / **10 Sekunden vor**       | <kbd>Umschalt</kbd>+<kbd>←</kbd> / <kbd>Umschalt</kbd>+<kbd>→</kbd> springen 5 Sek. |
| **Wiedergabegeschwindigkeit** / **Stummschalten**  | Lautstärke und Stummschaltung werden für das nächste Video übernommen              |

Unter **Weitere Optionen** (...) finden Sie:

::: figure docs-video-controls
alt: 'Videosteuerleiste und Menü „Weitere Optionen“'
:::

- **Endlosschleife** und A-B-Wiederholung (**Punkt A setzen** / **Punkt B setzen**)
- **Audiospur** und **Untertitel**
- **Aktuellen Frame als Miniaturansicht festlegen**
- **Standbild speichern** (als PNG im Ordner `Bilder\MediaDeck`)

## PDFs und Archive

- ZIP-, 7z- und RAR-Archive zeigen die enthaltenen Bilder als Seiten an. Blättern Sie mit <kbd>PageUp</kbd> / <kbd>PageDown</kbd> oder dem Mausrad (<kbd>←</kbd> / <kbd>→</kbd> wechseln weiterhin zwischen Dateien).
- Mit **Ab Seite der Miniaturansicht anzeigen** im Kontextmenü öffnen Sie die Datei direkt auf der Seite der Miniaturansicht.

## Mit externen Programmen öffnen

Sie können Dateien auch in Apps öffnen, die unter **Externe Programme** in den Einstellungen registriert sind. Bei Apps mit **Argumente mit Position** öffnen Sie über **Mit &lt;Toolname&gt; ab Position der Miniaturansicht öffnen** bzw. **Mit &lt;Toolname&gt; ab Seite der Miniaturansicht öffnen** (oder „Mit externem Programm ...“, wenn kein Toolname vergeben ist) ein Video ab der entsprechenden Stelle oder ein PDF bzw. Archiv auf der passenden Seite (siehe [Einstellungen](/docs/settings)).
