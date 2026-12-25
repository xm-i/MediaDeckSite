---
title: Suche
description: 'Such-Tokens, OR-Zeilen und Ausschlüsse, Bedingungen mit prop. und meta. sowie Suchverlauf.'
---

# Suche

Bei der Eingabe im Suchfeld erscheinen Vorschläge. Jede gewählte Bedingung wird als Token eingefügt und lässt sich frei kombinieren. Mit <kbd>Strg</kbd>+<kbd>F</kbd> springen Sie ins Suchfeld.

## Arten von Bedingungen

| Art                          | Beschreibung                                                                                                                                                                 |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Stichwort**                | Dateien, deren Pfad den Text enthält. Ohne Auswahl eines Vorschlags wird ein Stichwort erstellt. Mehrere Stichwörter können durch Komma (,) getrennt eingegeben werden       |
| **Tag**                      | Vorschläge nach Name, Aussprache oder Alias. Ein übergeordneter Tag schließt Dateien mit seinen untergeordneten Tags ein                                                     |
| **Ordner** / **Album**       | Vorschläge nach Ordner- oder Albumnamen                                                                                                                                      |
| **Eigenschaft** (`prop.`)    | Vergleich von Auflösung, Dateigröße, Bewertung, Datum und mehr. Siehe Liste unten                                                                                            |
| **Metadaten** (`meta.`)      | Suche in Schlüsseln und Werten von EXIF- und weiteren Metadaten. Ein leerer Schlüssel durchsucht alle Schlüssel. Da alle Elemente geprüft werden, kann dies in großen Bibliotheken dauern |
| **Kartenausschnitt**         | Wird über **Diesen Bereich auflisten** in der Karte hinzugefügt (siehe [Karte](/docs/map))                                                                                   |

## AND und OR

- Alle Bedingungen innerhalb einer Zeile müssen zutreffen (AND).
- Mit **+ OR** fügen Sie eine weitere Zeile hinzu; angezeigt werden Dateien, die mindestens einer Zeile entsprechen (OR). Leere Zeilen werden automatisch entfernt.
- Der im linken Bereich gewählte Ordner bzw. das Album sowie die Filter gelten für alle Zeilen.

Beispiel: Eine Zeile mit dem Tag „Katze“ und `prop.Rate >= 4` sowie eine zweite Zeile mit dem Tag „Hund“ findet Katzenfotos mit Bewertung ab 4 oder beliebige Hundefotos.

::: figure docs-search-rows
alt: 'Zwei Bedingungszeilen im Suchfeld: das Stichwort „bird“ mit Bewertung ab 4 und der Ordner Mammals'
items:
  - Als intelligentes Album speichern
  - 'Tokens (Stichwort und Eigenschaft)'
  - '„+ OR“ (fügt eine Zeile hinzu)'
  - 'Hinzugefügte Zeile (Ordner-Token)'
:::

## Ausschließen

Klicken Sie mit der rechten Maustaste auf ein Token und wählen Sie **Ausschließen**, um Dateien auszuschließen, die auf die Bedingung zutreffen. Stichwörter können Sie auch direkt mit vorangestelltem `-` eingeben (z. B. `-draft`). Stichwörter, Tags, Eigenschaften, Metadaten und Kartenausschnitte lassen sich ausschließen.

## Eigenschaften (`prop.`)

Geben Sie `prop.` ein, um Vorschläge für Eigenschaften zu sehen. Nach der Auswahl öffnet sich ein Dialogfeld für Operator und Wert. Zahlen und Daten verwenden `>` `>=` `=` `<=` `<`; Texte lassen sich auf Übereinstimmung oder „Enthält“ prüfen.

::: figure docs-prop-dialog
alt: Dialogfeld für Eigenschafts-Suchbedingungen
:::

Beispiele: `prop.Width >= 3840`, `prop.Rate > 3`, `prop.TagCount = 0` (ohne Tags)

| Eigenschaft                | Beschreibung                                              |
| -------------------------- | --------------------------------------------------------- |
| `Rate`                     | Bewertung                                                 |
| `Width`                    | Breite                                                    |
| `Height`                   | Höhe                                                      |
| `UsageCount`               | Verwendungsanzahl                                         |
| `TagCount`                 | Anzahl der Tags                                           |
| `AlbumCount`               | Anzahl der Alben                                          |
| `AspectRatio`              | Seitenverhältnis (Breite ÷ Höhe; über 1 ist Querformat)   |
| `FileSize`                 | Dateigröße (z. B. 400MB; 1,5GB)                           |
| `Duration`                 | Dauer (z. B. 600; 10:00; 10m; 1h30m)                      |
| `CreationTime`             | Erstelldatum                                              |
| `ModifiedTime`             | Änderungsdatum                                            |
| `LastAccessTime`           | Letzter Zugriff                                           |
| `RegisteredTime`           | Hinzugefügt am                                            |
| `TakenTime`                | Aufnahmedatum                                             |
| `MediaType`                | Medientyp                                                 |
| `HealthStatus`             | Lesestatus                                                |
| `IsExists`                 | Datei vorhanden                                           |
| `IsInvalid`                | Ungültige Datei                                           |
| `IsAutoGeneratedThumbnail` | Automatisch erstellte Miniaturansicht                     |
| `IsUnderFolderGroup`       | In Ordnergruppe                                           |
| `Description`              | Beschreibung                                              |
| `DirectoryPath`            | Ordnerpfad                                                |
| `FilePath`                 | Dateipfad                                                 |
| `CameraMake`               | Kamerahersteller                                          |
| `CameraModel`              | Kameramodell                                              |
| `LensModel`                | Objektiv                                                  |

## Suche speichern

Speichern Sie häufig genutzte Suchen über die Speichern-Schaltfläche links im Suchfeld als [intelligentes Album](/docs/repository). Sortierungen und Filter lassen sich als Voreinstellungen speichern (siehe [Sortieren, Filtern und Gruppieren](/docs/sort-filter-group)).

## Verlauf

Jede Änderung der Suche wird im Verlauf abgelegt. Mit <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> oder den Zurück-/Vorwärts-Tasten Ihrer Maus navigieren Sie darin.
