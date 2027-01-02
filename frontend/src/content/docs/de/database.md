---
title: Datenbankstruktur
description: ER-Diagramm und Tabellendefinitionen (alle Tabellen, Spalten, Einschränkungen und Indizes) der SQLite-Datenbank, in der MediaDeck Ihre Bibliothek speichert, und worauf Sie beim direkten Ansehen oder Bearbeiten mit anderen Programmen achten müssen.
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

Das ER-Diagramm zeigt nur die wichtigsten Spalten. Alle Spalten, Einschränkungen und Indizes finden Sie in den Tabellendefinitionen unten.

## Tabellenübersicht

| Tabelle | Primärschlüssel | Zweck |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Grundlegende Informationen für jede in der Bibliothek registrierte Datei |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Zusätzliche Angaben für Bilddateien (derzeit nicht verwendet) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Dauer, Drehung, Miniaturansicht-Position und Fortsetzungsposition von Videos |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Für die PDF-Miniaturansicht verwendete Seitennummer |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Für die Archiv-Miniaturansicht verwendeter Eintragsname |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Relativer Pfad des für die Ordnergruppen-Miniaturansicht verwendeten Elements |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Breiten-/Längengradpaare und per Reverse Geocoding ermittelte Anzeigenamen |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Adresshierarchie eines Ortes (Land, Bundesland/Region, Stadt usw.) |
| [`Tags`](#tags) | `TagId` | Tag-Definitionen (Kategorie, übergeordnetes Tag, Name, Aussprache, Beschreibung) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Aliase von Tags und deren Aussprache |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Kategorien zur Gruppierung von Tags |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Verknüpfungstabelle zwischen Dateien und Tags |
| [`Albums`](#albums) | `AlbumId` | Definitionen normaler und intelligenter Alben |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Verknüpfungstabelle zwischen Dateien und normalen Alben |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | Verlauf der geöffneten Dateien |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Definitionen benutzerdefinierter Eigenschaften |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Auswahlwerte für benutzerdefinierte Eigenschaften vom Typ Auswahl |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | An Dateien gesetzte Werte benutzerdefinierter Eigenschaften |
| [`DbVersions`](#dbversions) | `Id` | Datenbank-Schemaversion (eine einzige Zeile) |

## Tabellendefinitionen

Verwendete Notation in den Tabellendefinitionen:

- Typ: SQLite-Speicherklasse (`INTEGER` / `TEXT` / `REAL`)
- Einschränkungen: `PK` (Primärschlüssel), `FK` (Fremdschlüssel), `UK` (eindeutiger Einzelspalten-Index), `NOT NULL`, `NULL` (darf NULL sein), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (Sortierung ohne Beachtung der Groß-/Kleinschreibung)

### `MediaItems`

Zentrale Tabelle mit den grundlegenden Informationen für jede in der Bibliothek registrierte Datei (oder Ordnergruppe).

- **Primärschlüssel**: `MediaItemId`
- **Fremdschlüssel**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Indizes**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Medienobjekt-ID (automatisch hochgezählt) |
| `MediaType` | `INTEGER` | `NOT NULL` | Medientyp. `0`: Bild, `1`: Video, `2`: PDF, `3`: Archiv, `4`: Ordnergruppe, `99`: unbekannt |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Vollständiger Pfad des übergeordneten Ordners |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Vollständiger Pfad der Datei (bzw. des Ordners bei Ordnergruppen). Eindeutig ohne Beachtung der Groß-/Kleinschreibung |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Relativer Pfad des Vorschaubilds (relativ zu `thumbs/<Größe>/` im Datenordner). `NULL`, wenn noch nicht erstellt |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Größe der zuletzt erstellten normalen Miniaturansicht in Pixeln (`0`, wenn nicht vorhanden) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Größe der zuletzt erstellten großen Miniaturansicht in Pixeln (entspricht `thumbs/large/<Größe>/`). `NULL`, wenn noch nicht erstellt |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Relativer Pfad der Kopie des als Miniaturansicht festgelegten Originalbilds (relativ zu `thumbnail-sources` im Datenordner). `NULL`, wenn keines festgelegt oder behalten wurde |
| `Latitude` | `REAL` | `NULL`, `FK` | Breitengrad (Grad). Verweist zusammen mit `Longitude` auf `Positions`. `NULL`, wenn kein Ort vorhanden ist |
| `Longitude` | `REAL` | `NULL`, `FK` | Längengrad (Grad). Verweist zusammen mit `Latitude` auf `Positions`. `NULL`, wenn kein Ort vorhanden ist |
| `Altitude` | `REAL` | `NULL` | Höhe (Meter). `NULL`, wenn nicht verfügbar |
| `FileSize` | `INTEGER` | `NOT NULL` | Dateigröße in Byte (`0` bei Ordnergruppen) |
| `Rate` | `INTEGER` | `NOT NULL` | Bewertung. `-1` für unbewertet, `1`–`5` für bewertet |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Ob es sich um einen Favoriten handelt (`0`: nein, `1`: ja) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Verwendungsanzahl (kumulierte Anzahl der Öffnungen usw.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Beschreibungstext (leere Zeichenfolge, wenn nicht gesetzt) |
| `Width` | `INTEGER` | `NOT NULL` | Auflösung Breite in Pixeln (`0`, wenn nicht ermittelbar) |
| `Height` | `INTEGER` | `NOT NULL` | Auflösung Höhe in Pixeln (`0`, wenn nicht ermittelbar) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Teil-Hash für die Duplikaterkennung (SHA-256 der ersten 1 MB als hexadezimale Großbuchstaben). `NULL`, wenn nicht berechnet |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Datum und Uhrzeit der Berechnung von `PreHash` (Ortszeit). `NULL`, wenn nicht berechnet oder Neuberechnung ausstehend |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | SHA-256-Hash der gesamten Datei (hexadezimale Großbuchstaben). Wird nur bei `PreHash`-Kollision berechnet, sonst `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Datum und Uhrzeit der Berechnung von `FullHash` (Ortszeit). `NULL`, wenn nicht berechnet |
| `CreationTime` | `TEXT` | `NOT NULL` | Erstellungsdatum im Dateisystem (Ortszeit) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | Änderungsdatum im Dateisystem (Ortszeit) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | Datum des letzten Zugriffs im Dateisystem (Ortszeit) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Registrierungszeitpunkt in der Bibliothek (Ortszeit) |
| `LastViewedTime` | `TEXT` | `NULL` | Zeitpunkt der letzten Ansicht in MediaDeck (Ortszeit). `NULL`, wenn noch nie geöffnet |
| `TakenTime` | `TEXT` | `NULL` | Aufnahmezeitpunkt (EXIF bei Bildern, Container-Erstellungsdatum bei Videos; Ortszeit). `NULL`, wenn nicht verfügbar |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Aus Metadaten extrahierter Kamerahersteller. `NULL`, wenn nicht verfügbar |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Aus Metadaten extrahiertes Kameramodell. `NULL`, wenn nicht verfügbar |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Aus Metadaten extrahiertes Objektivmodell. `NULL`, wenn nicht verfügbar |
| `IsExists` | `INTEGER` | `NOT NULL` | Ob die Datei (oder der Ordner) auf dem Datenträger vorhanden ist (`0`: fehlt, `1`: vorhanden) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Kennzeichen für ungültige Datei (`0` / `1`). Derzeit nicht verwendet (immer `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Ob die Miniaturansicht automatisch mit der Standardmethode erzeugt wurde (`0`: manuell, `1`: automatisch) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Ob die Datei innerhalb einer Ordnergruppe liegt (`0`: nein, `1`: ja). Zum Ausblenden aus der normalen Liste |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Ob der Dateiinhalt nur in der Cloud liegt und nicht auf diesen PC heruntergeladen wurde (`0`: nein, `1`: ja) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Lesestatus der Datei. `0`: normal, `1`: Lesefehler, `2`: noch nicht gelesen (ohne Download registrierte reine Cloud-Datei) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Fehlermeldung bei fehlgeschlagenem Lesen oder Download. Sonst `NULL` |
| `AdditionalInfo` | `TEXT` | `NULL` | Für zukünftige Erweiterungen reservierte JSON-Spalte. Derzeit nicht verwendet |
| `Metadata` | `TEXT` | `NULL` | Aus der Datei gelesenes Metadaten-JSON (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Zusätzliche Angaben für Bilddateien (1:1 zu `MediaItems`). Derzeit werden keine Zeilen erstellt (für Zukunft/Kompatibilität reserviert).

- **Primärschlüssel**: `MediaItemId`
- **Fremdschlüssel**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | Bildausrichtung. Derzeit nicht verwendet |

### `VideoFiles`

Zusätzliche Angaben für Videodateien (1:1 zu `MediaItems`).

- **Primärschlüssel**: `MediaItemId`
- **Fremdschlüssel**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | Videodauer in Sekunden. `NULL`, wenn nicht verfügbar |
| `Rotation` | `INTEGER` | `NULL` | Drehwinkel des Videos in Grad. `NULL`, wenn nicht in den Metadaten enthalten |
| `ThumbnailTime` | `REAL` | `NULL` | Wiedergabeposition (Sekunden) des für die Miniaturansicht verwendeten Frames. `NULL` bei eigenem Bild oder Registrierung vor der Erfassung |
| `ResumeTime` | `REAL` | `NULL` | Position (Sekunden), an der die Wiedergabe im integrierten Player beendet wurde. `NULL` bei nie abgespielten, kurzen oder fast bis zum Ende gesehenen Videos |

### `PdfFiles`

Zusätzliche Angaben für PDF-Dateien (1:1 zu `MediaItems`).

- **Primärschlüssel**: `MediaItemId`
- **Fremdschlüssel**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | Für die Miniaturansicht verwendete Seitennummer (ab `1`). `NULL` bei eigenem Bild oder Registrierung vor der Erfassung |

### `ArchiveFiles`

Zusätzliche Angaben für Archivdateien (1:1 zu `MediaItems`).

- **Primärschlüssel**: `MediaItemId`
- **Fremdschlüssel**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Eintragsname des für die Miniaturansicht verwendeten Bilds im Archiv. `NULL` bei eigenem Bild oder Registrierung vor der Erfassung |

### `FolderGroupFiles`

Zusätzliche Angaben für Ordnergruppen (1:1 zu `MediaItems`).

- **Primärschlüssel**: `MediaItemId`
- **Fremdschlüssel**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Relativer Pfad (ausgehend vom Ordner der Ordnergruppe) des für die Miniaturansicht verwendeten Elements. `NULL` bei eigenem Bild oder Registrierung vor der Erfassung |

### `Positions`

Orte anhand von Breiten-/Längengradpaaren sowie per Reverse Geocoding ermittelte Anzeigenamen.

- **Primärschlüssel**: (`Latitude`, `Longitude`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Breitengrad (Grad) |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Längengrad (Grad) |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Anzeigename des Ortes. `NULL`, wenn noch nicht abgefragt oder kein Treffer |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Ob Adressdaten abgerufen wurden (`0`: noch nicht, `1`: abgerufen) |

### `PositionAddresses`

Adresshierarchie (Land, Region, Stadt usw.) eines Ortes. Nicht abgefragte Orte haben keine Zeilen.

- **Primärschlüssel**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Fremdschlüssel**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Breitengrad des Ortes (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Längengrad des Ortes (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Hierarchiereihenfolge (aufsteigend ab `0`; `0` ist die oberste Ebene wie das Land, höhere Werte sind feiner) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Typ der Verwaltungseinheit (z. B. `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Ortsname dieser Ebene |

### `Tags`

Definitionen der in der Bibliothek verwendeten Tags. Tags können zu einer Kategorie gehören und ein übergeordnetes Tag haben.

- **Primärschlüssel**: `TagId`
- **Fremdschlüssel**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Indizes**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Tag-ID (automatisch hochgezählt) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | Zugeordnete `TagCategories.TagCategoryId`. `NULL`, wenn nicht kategorisiert |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | Übergeordnete `Tags.TagId`. `NULL` bei Tags der obersten Ebene |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Tag-Name. Eindeutig ohne Beachtung der Groß-/Kleinschreibung |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Aussprache/Lesung für Suche und Autovervollständigung. `NULL`, wenn nicht gesetzt |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Beschreibung des Tags (leere Zeichenfolge, wenn nicht gesetzt) |

### `TagAliases`

Aliase und Aussprachen, die einem Tag zugeordnet sind.

- **Primärschlüssel**: (`TagId`, `TagAliasId`)
- **Fremdschlüssel**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Laufende Nummer zur Unterscheidung der Aliase innerhalb derselben `TagId` (ab `0`) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Aliasname |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Aussprache des Alias. `NULL`, wenn nicht gesetzt |

### `TagCategories`

Definitionen der Kategorien zum Gruppieren von Tags.

- **Primärschlüssel**: `TagCategoryId`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Tag-Kategorie-ID (automatisch hochgezählt) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Kategoriename |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Beschreibung der Kategorie (leere Zeichenfolge, wenn nicht gesetzt) |

### `MediaItemTags`

Verknüpfungstabelle für die n:m-Beziehung zwischen Medienobjekten und Tags.

- **Primärschlüssel**: (`MediaItemId`, `TagId`)
- **Fremdschlüssel**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugeordnete `Tags.TagId` |

### `Albums`

Definitionen normaler Alben und intelligenter Alben.

- **Primärschlüssel**: `AlbumId`
- **Index**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Album-ID (automatisch hochgezählt) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Durch `/` getrennter virtueller Pfad (z. B. `Reise/2024/Hokkaido`). Eindeutig ohne Beachtung der Groß-/Kleinschreibung |
| `CreatedTime` | `TEXT` | `NOT NULL` | Erstellungszeitpunkt des Albums (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Zeitpunkt des letzten Öffnens (UTC; für zuletzt verwendete Alben) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Suchbedingungen eines intelligenten Albums als JSON (internes Format). `NULL` bei normalen Alben |

### `MediaItemAlbums`

Verknüpfungstabelle zwischen Medienobjekten und normalen Alben. Intelligente Alben haben hier keine Zeilen.

- **Primärschlüssel**: (`MediaItemId`, `AlbumId`)
- **Fremdschlüssel**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Übergeordnete `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | Zeitpunkt des Hinzufügens zum Album (UTC) |

### `MediaItemViewHistories`

Ansichtsverlauf für Medienobjekte. Bei jedem Öffnen wird eine Zeile angehängt.

- **Primärschlüssel**: `MediaItemViewHistoryId`
- **Fremdschlüssel**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Indizes**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Verlaufs-ID (automatisch hochgezählt) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | Geöffnete `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | Zeitpunkt des Öffnens (Ortszeit) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Quelle. `1`: Detailansicht (inkl. Vollbild und Diashow), `2`: externes Programm, `3`: LAN-Webviewer |

### `CustomProperties`

Definitionen benutzererstellter benutzerdefinierter Eigenschaften.

- **Primärschlüssel**: `CustomPropertyId`
- **Index**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | ID der benutzerdefinierten Eigenschaft (automatisch hochgezählt) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Eigenschaftsname. Eindeutig ohne Beachtung der Groß-/Kleinschreibung |
| `ValueType` | `INTEGER` | `NOT NULL` | Werttyp. `0`: Text, `1`: Zahl, `2`: Datum, `3`: Ja/Nein, `4`: Auswahl |
| `IsArray` | `INTEGER` | `NOT NULL` | Ob mehrere Werte pro Datei erlaubt sind (`0`: einzelner Wert, `1`: mehrere Werte) |
| `MinValue` | `REAL` | `NULL` | Minimaler Zahlenwert. `NULL`, wenn unbegrenzt oder nicht numerisch |
| `MaxValue` | `REAL` | `NULL` | Maximaler Zahlenwert. `NULL`, wenn unbegrenzt oder nicht numerisch |
| `SortOrder` | `INTEGER` | `NOT NULL` | Anzeigereihenfolge (kleinere Werte weiter oben) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Medientypen, für die auch ohne Wert ein Eingabefeld angezeigt wird (Bitflag-Summe: `0`: keine, `1`: Bild, `2`: Video, `4`: PDF, `8`: Archiv, `16`: Ordnergruppe) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Medientypen, für die keine Werte eingegeben werden können (gleiche Bitflags wie `InputMediaTypes`; `0` bedeutet für alle Typen verfügbar) |

### `CustomPropertyChoices`

Auswahlwerte für benutzerdefinierte Eigenschaften vom Typ Auswahl (`ValueType = 4`).

- **Primärschlüssel**: `CustomPropertyChoiceId`
- **Fremdschlüssel**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Auswahl-ID (automatisch hochgezählt) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | Übergeordnete `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Auswahlname. Innerhalb derselben `CustomPropertyId` eindeutig ohne Beachtung der Groß-/Kleinschreibung |
| `SortOrder` | `INTEGER` | `NOT NULL` | Anzeigereihenfolge der Auswahlwerte (kleinere Werte weiter oben) |

### `MediaItemCustomProperties`

Werte benutzerdefinierter Eigenschaften an Medienobjekten. Dateien ohne Wert haben hier keine Zeilen.

- **Primärschlüssel**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Fremdschlüssel**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Indizes**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Zugehörige `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Laufende Nummer für mehrere Werte derselben Datei und Eigenschaft (nach dem Löschen von Auswahlen können Lücken entstehen) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Wert für Text und Datum (Datumsformat `yyyy-MM-dd`). `NULL` bei anderen Typen |
| `NumberValue` | `REAL` | `NULL` | Wert für Zahl und Ja/Nein (`1` und `0` für Ja/Nein). `NULL` bei anderen Typen |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | Ausgewählte `CustomPropertyChoices.CustomPropertyChoiceId` beim Typ Auswahl. `NULL` bei anderen Typen |

### `DbVersions`

Speichert die Datenbank-Schemaversion (normalerweise eine einzige Zeile mit `Id = 1`).

- **Primärschlüssel**: `Id`

| Spalte | Typ | Einschränkungen | Beschreibung |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Datensatz-ID (verwendet den festen Wert `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Aktuelle Datenbank-Versionsnummer (aktuell `20`) |

## Als JSON gespeicherte Spalten

| Spalte | Inhalt |
| --- | --- |
| `MediaItems.Metadata` | Aus der Datei gelesene Metadaten in der Form `{"Entries":[{"Key":"…","Value":"…"}]}`. Alle Werte sind Zeichenfolgen. Wird beim erneuten Einlesen mit **Nur Metadaten aktualisieren** überschrieben |
| `MediaItems.AdditionalInfo` | Derzeit nicht verwendet |
| `Albums.SmartSearchConditionJson` | Suchbedingungen eines intelligenten Albums. `NULL` bedeutet ein normales Album. Das Format ist intern für MediaDeck und kann sich zwischen Versionen ändern, bearbeiten Sie es daher nicht. Intelligente Alben haben keine Zeilen in `MediaItemAlbums`; ihre Dateien werden über die Suchbedingungen gesammelt |

## Werteformate

- Zeichenfolgen werden ohne Beachtung der Groß-/Kleinschreibung verglichen (Sortierung `NOCASE`). Das gilt auch für die Eindeutigkeit von Tag-Namen, Dateipfaden, Albumpfaden, Namen benutzerdefinierter Eigenschaften und Auswahlnamen.
- Datum und Uhrzeit sind Zeichenfolgen der Form `2026-12-21 13:45:00.1234567`.
- Zeitstempel in `MediaItems` und `MediaItemViewHistories.ViewedTime` werden in Ortszeit gespeichert, während `Albums.CreatedTime`, `Albums.LastAccessedTime` und `MediaItemAlbums.AddedTime` in UTC gespeichert werden.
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
