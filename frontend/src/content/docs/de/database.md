---
title: Datenbankstruktur
description: Tabellen und ER-Diagramm der SQLite-Datenbank, in der MediaDeck Ihre Bibliothek speichert, und worauf Sie beim direkten Ansehen oder Bearbeiten mit anderen Programmen achten müssen.
---

# Datenbankstruktur

MediaDeck speichert die Informationen Ihrer Bibliothek, etwa registrierte Dateien, Tags, Alben und Ortsangaben, in einer einzigen SQLite-Datenbank. Diese Seite richtet sich an fortgeschrittene Benutzer, die die Datenbank mit einem externen SQLite-Programm direkt ansehen oder bearbeiten möchten.

::: note
Das direkte Bearbeiten der Datenbank wird nicht unterstützt und geschieht vollständig auf eigene Gefahr. Wenn die Konsistenz verloren geht, startet MediaDeck unter Umständen nicht mehr oder Informationen der Bibliothek gehen verloren. Wenn Sie nur hineinsehen möchten, öffnen Sie besser eine Kopie der Datei.
:::

## Speicherort der Datenbank

Die Datenbank ist die Datei `pix.db` im Datenordner. Den Datenordner öffnen Sie über **Datenordner öffnen** in den Einstellungen unter **Umgebung** &gt; **Daten** (wie Sie den Ort ändern, steht unter [Einstellungen](/docs/settings)).

Im selben Ordner liegen außerdem diese Dateien.

| Datei | Inhalt |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | Temporäre Dateien mit Änderungen, die gerade geschrieben werden (WAL-Modus). Immer zusammen mit `pix.db` behandeln |
| `pix.db.bak-v<Version>-<Datum>` | Eine Datenbanksicherung. Neben automatischen Sicherungen vor einem Update gibt es auch Sicherungen mit der Endung `-manual` (manuell unter Wartung erstellt) oder `-restore` (automatisch vor einer Wiederherstellung erstellt) |

## Vor dem Bearbeiten

Wenn Sie die Datenbank nur sichern oder wiederherstellen möchten, erledigen Sie das direkt in der App unter **Menu** &gt; **Wartung** (siehe [Tools](/docs/tools)). Für die direkte Bearbeitung mit einem externen Programm befolgen Sie diese Schritte.

1. Beenden Sie MediaDeck und prüfen Sie im Task-Manager, dass kein `MediaDeck.exe` mehr läuft. Wenn Sie bei laufendem MediaDeck bearbeiten, kann das mit dessen Schreibvorgängen kollidieren, sodass Änderungen verloren gehen oder die Datenbank beschädigt wird.
2. Sichern Sie `pix.db`, indem Sie die Datei an einen anderen Ort kopieren, zusammen mit `pix.db-wal` und `pix.db-shm`, falls vorhanden.
3. Löschen Sie nicht nur `pix.db-wal` und `pix.db-shm` und verschieben Sie nicht nur `pix.db`. Die `-wal`-Datei kann Änderungen enthalten, die noch nicht in `pix.db` zurückgeschrieben wurden. Normalerweise werden sie beim Beenden von MediaDeck zurückgeschrieben und die Dateien entfernt.
4. Führen Sie nach dem Öffnen in einem externen Programm zuerst `PRAGMA foreign_keys = ON;` aus. Standardmäßig setzt SQLite weder Fremdschlüssel noch das daran gekoppelte Löschen durch. Dann verhält es sich anders als MediaDeck und in anderen Tabellen bleiben Zeilen zurück.

## ER-Diagramm

::: diagram db-schema
alt: ER-Diagramm der MediaDeck-Datenbank. In der Mitte steht MediaItems, verbunden mit den typspezifischen Angaben (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), den Orten (Positions, PositionAddresses), den Tags (Tags, TagAliases, TagCategories, MediaItemTags), den Alben (Albums, MediaItemAlbums), dem Ansichtsverlauf (MediaItemViewHistories) und den benutzerdefinierten Eigenschaften (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions steht für sich.
caption: Tabellen und Beziehungen der Datenbankversion {version}. Klicken Sie auf das Diagramm, um es in voller Größe zu öffnen. PK ist ein Primärschlüssel, FK ein Fremdschlüssel und UK eine eindeutige Spalte. Gestrichelte Linien sind Beziehungen, bei denen das übergeordnete Element fehlen darf (NULL sein kann).
:::

## Tabellen

| Tabelle | Inhalt |
| --- | --- |
| `MediaItems` | Eine Zeile pro Datei in der Bibliothek: Pfad, Größe, Auflösung, Datumsangaben, Bewertung, Favorit, Beschreibung, Hashes, Ort und mehr |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | Zusätzliche Angaben je Typ (1:1 zu `MediaItems`, etwa die Wiedergabeposition, Seite oder innere Datei für die Miniaturansicht und die Position, an der die Videowiedergabe beendet wurde) |
| `Positions` | Orte (ein Paar aus Breiten- und Längengrad) und ihre Anzeigenamen |
| `PositionAddresses` | Adresshierarchie eines Ortes (Land, Bundesland/Region, Stadt usw.; Orte, die nicht abgefragt wurden, haben keine Zeilen) |
| `Tags` | Tags (Name, Aussprache, Beschreibung, Kategorie, übergeordnetes Tag) |
| `TagAliases` | Aliase von Tags und deren Aussprache |
| `TagCategories` | Kategorien von Tags |
| `MediaItemTags` | Welche Tags an welchen Dateien hängen |
| `Albums` | Alben (Pfad, Erstellungszeit und Suchbedingungen intelligenter Alben) |
| `MediaItemAlbums` | Welche Dateien in welchen Alben sind (mit Zeitpunkt des Hinzufügens) |
| `MediaItemViewHistories` | Ansichtsverlauf (Zeitpunkt `ViewedTime` und Quelle `ViewSource`) |
| `CustomProperties` | Definitionen benutzerdefinierter Eigenschaften (Name, Werttyp, Mehrfachwerte erlaubt, Zahlenbereich, Ziel-Medientypen für Anzeige und Verfügbarkeit usw.) |
| `CustomPropertyChoices` | Auswahlwerte für benutzerdefinierte Eigenschaften vom Typ Auswahl |
| `MediaItemCustomProperties` | Werte benutzerdefinierter Eigenschaften an Dateien (Dateien ohne Wert haben keine Zeilen) |
| `DbVersions` | Die Datenbankversion (eine einzige Zeile) |

Die wichtigsten Spalten von `MediaItems` sind folgende.

| Spalte | Inhalt |
| --- | --- |
| `MediaType` | Typ. 0: Bild, 1: Video, 2: PDF, 3: Archiv, 4: Ordnergruppe, 99: unbekannt |
| `FilePath` / `DirectoryPath` | Vollständiger Pfad der Datei und ihr übergeordneter Ordner. `FilePath` ist ohne Beachtung der Groß-/Kleinschreibung eindeutig |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | Bewertung, Favorit (0 / 1), Verwendungsanzahl und Beschreibung |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | Aufnahme-, Erstellungs-, Änderungs-, Registrierungsdatum und Zeitpunkt der letzten Ansicht |
| `Latitude` / `Longitude` | Ort. Verweist auf eine Zeile in `Positions`. NULL, wenn kein Ort vorhanden ist |
| `IsExists` / `IsCloudOnly` | Ob die Datei gefunden wird (0 / 1) und ob ihr Inhalt nur in der Cloud liegt und nicht auf diesen PC heruntergeladen wurde (0 / 1) |
| `HealthStatus` / `ErrorMessage` | Ob die Datei gelesen werden konnte (0: normal, 1: Lesefehler, 2: noch nicht gelesen) und die Fehlerdetails |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | Wo das Bild der Miniaturansicht liegt (ein Pfad relativ zu `thumbs` im Datenordner) und wo das als Miniaturansicht festgelegte Originalbild liegt (ein Pfad relativ zu `thumbnail-sources` im Datenordner; NULL, wenn keines festgelegt oder behalten wurde) |

In `Tags` ist `ParentTagId` die `TagId` des übergeordneten Tags oder NULL bei einem Tag der obersten Ebene.

In `CustomProperties` ist `ValueType` der Werttyp (0: Text, 1: Zahl, 2: Datum, 3: Ja/Nein, 4: Auswahl), und `InputMediaTypes` sowie `UnavailableMediaTypes` speichern die Ziel-Medientypen als Bitkombination (1: Bild, 2: Video, 4: PDF, 8: Archiv, 16: Ordnergruppe). In `MediaItemCustomProperties` werden Text und Datum (`yyyy-MM-dd`) in `Value`, Zahlen und Ja/Nein (0 / 1) in `NumberValue` und Auswahlwerte in `CustomPropertyChoiceId` gespeichert.

## Als JSON gespeicherte Spalten

| Spalte | Inhalt |
| --- | --- |
| `MediaItems.Metadata` | Aus der Datei gelesene Metadaten in der Form `{"Entries":[{"Key":"…","Value":"…"}]}`. Alle Werte sind Zeichenfolgen. Wird beim erneuten Einlesen mit **Nur Metadaten aktualisieren** überschrieben |
| `MediaItems.AdditionalInfo` | Derzeit nicht verwendet |
| `Albums.SmartSearchConditionJson` | Suchbedingungen eines intelligenten Albums. NULL bedeutet ein normales Album. Das Format ist intern für MediaDeck und kann sich zwischen Versionen ändern, bearbeiten Sie es daher nicht. Intelligente Alben haben keine Zeilen in `MediaItemAlbums`; ihre Dateien werden über die Suchbedingungen gesammelt |

## Werteformate

- Zeichenfolgen werden ohne Beachtung der Groß-/Kleinschreibung verglichen (Sortierung `NOCASE`). Das gilt auch für die Eindeutigkeit von Tag-Namen, Dateipfaden, Albumpfaden, Namen benutzerdefinierter Eigenschaften und Auswahlnamen.
- Datum und Uhrzeit sind Zeichenfolgen der Form `2026-12-21 13:45:00.1234567`.
- Wahrheitswerte sind 0 und 1.

## Daten konsistent halten

- Löschen Sie Dateien und Tags nach Möglichkeit in MediaDeck. Wenn Sie bei aktivierten Fremdschlüsseln eine Zeile aus `MediaItems` löschen, werden auch die Verknüpfungen zu Tags, Alben, benutzerdefinierten Eigenschaften und Ansichtsverlauf sowie die typspezifischen Zeilen gelöscht; die Bilder der Miniaturansichten in `thumbs` und die Originalbilder in `thumbnail-sources` bleiben jedoch erhalten.
- Ändern Sie `Version` in `DbVersions` nicht. MediaDeck liest diesen Wert bei jedem Start, um zu entscheiden, ob die Datenbankstruktur aktualisiert wird.
- Prüfen Sie nach dem Bearbeiten, dass `PRAGMA integrity_check;` den Wert `ok` liefert und `PRAGMA foreign_key_check;` nichts zurückgibt.
- Wenn MediaDeck nicht mehr startet, lassen Sie es geschlossen, löschen Sie `pix.db`, `pix.db-wal` und `pix.db-shm` aus dem Datenordner und legen Sie Ihre gesicherten Dateien zurück. Details zu Startfehlern werden in `log` im Datenordner protokolliert.

## MediaDeck-Updates und Datenbankversion

Ein Update von MediaDeck kann Tabellen oder Spalten hinzufügen. In diesem Fall legt MediaDeck beim Start zuerst eine Sicherung der alten Struktur an (`pix.db.bak-v<Version>-<Datum>`) und aktualisiert dann die Struktur. Die aktuelle Version prüfen Sie mit `SELECT Version FROM DbVersions;`. Zum Schutz Ihrer Daten lässt sich eine Datenbank, die von einem neueren MediaDeck aktualisiert wurde, nicht mit einem älteren MediaDeck öffnen.

| Version | Änderung |
| --- | --- |
| 2 | Indizes für die Suche nach Ordner und Hash zu `MediaItems` hinzugefügt |
| 3 | Größe der großen Miniaturansicht (`LargeThumbnailSize`) zu `MediaItems` hinzugefügt |
| 4 | Doppelte Tag-Namen zusammengeführt und Tag-Namen in `Tags` eindeutig gemacht |
| 5 | Spalten für Aufnahmeinformationen (etwa `TakenTime`) zu `MediaItems` hinzugefügt |
| 6 | Übergeordnetes Tag (`ParentTagId`) zu `Tags` hinzugefügt |
| 7 | Suchbedingungen intelligenter Alben (`SmartSearchConditionJson`) zu `Albums` hinzugefügt |
| 8 | Lesestatus der Datei (`HealthStatus`, `ErrorMessage`) zu `MediaItems` hinzugefügt |
| 9 | Wiedergabeposition der Miniaturansicht (`ThumbnailTime`) zu `VideoFiles` hinzugefügt |
| 10 | `PdfFiles` und `ArchiveFiles` hinzugefügt |
| 11 | `FolderGroupFiles` hinzugefügt |
| 12 | Position, an der die Wiedergabe beendet wurde (`ResumeTime`), zu `VideoFiles` hinzugefügt |
| 13 | Zeitpunkt der letzten Ansicht (`LastViewedTime`) zu `MediaItems` sowie Tabelle für den Ansichtsverlauf (`MediaItemViewHistories`) hinzugefügt |
| 14 | Favorit (`IsFavorite`) zu `MediaItems` hinzugefügt |
| 15 | Tabellen für benutzerdefinierte Eigenschaften (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) hinzugefügt |
| 16 | `PositionNameDetails` und die `BoundingBox*`-Spalten aus `Positions` entfernt sowie den Primärschlüssel von `PositionAddresses` auf `SequenceNumber` umgestellt |
| 17 | `InputMediaTypes` zu `CustomProperties` hinzugefügt (Medientypen, für die auch ohne Wert ein Eingabefeld angezeigt wird) |
| 18 | Relativen Pfad des als Miniaturansicht festgelegten Originalbilds (`ThumbnailSourceFileName`) zu `MediaItems` hinzugefügt |
| 19 | `UnavailableMediaTypes` zu `CustomProperties` hinzugefügt (Medientypen, für die keine Werte eingegeben werden können) |
| 20 | Status „Nur in der Cloud“ (`IsCloudOnly`) zu `MediaItems` hinzugefügt |

Eine Datenbank, die von einer älteren Version aktualisiert wurde, kann sich in Details der Einschränkungen und Indizes leicht von einer neu erstellten unterscheiden. Die genauen Definitionen sehen Sie mit `SELECT sql FROM sqlite_master;`.
