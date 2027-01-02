---
title: Database structure
description: ER diagram and table definitions (every table, column, constraint, and index) of the SQLite database that stores your MediaDeck library, and what to watch for when viewing or editing it directly with other tools.
---

# Database structure

MediaDeck stores your library, including registered files, tags, albums, and location data, in a single SQLite database. This page is a reference for advanced users who want to view or edit that database directly with an external SQLite tool.

::: note
Editing the database directly is not supported, and you do it entirely at your own risk. If its integrity breaks, MediaDeck may fail to start or you may lose library information. If you only want to look inside, open a copy of the file instead.
:::

## Where the database is

The database is `pix.db` in the data folder. Open the data folder with **Open data folder** in Settings under **Environment** &gt; **Data** (to use another location, see [Settings](/docs/settings)).

The same folder also contains these files.

| File | Contents |
| --- | --- |
| `pix.db-wal` / `pix.db-shm` | Temporary files holding changes being written (WAL mode). Always treat them as a set with `pix.db` |
| `pix.db.bak-v<version>-<date>` | A database backup. Besides automatic backups made before an update, some end with `-manual` (created from Maintenance) or `-restore` (created automatically before a restore) |

## Before you edit

If you only need to back up or restore the database, you can do so inside the app from **Menu** &gt; **Maintenance** (see [Tools](/docs/tools)). When editing directly with an external tool, follow these steps.

1. Exit MediaDeck and check in Task Manager that no `MediaDeck.exe` is left running. Editing while MediaDeck is running can collide with its writes, losing changes or corrupting the database.
2. Back up `pix.db` by copying it to another place, together with `pix.db-wal` and `pix.db-shm` if they exist.
3. Do not delete only `pix.db-wal` and `pix.db-shm`, or move only `pix.db`. The `-wal` file may hold changes that have not yet been written back to `pix.db`. Normally they are written back and the files removed when MediaDeck exits.
4. After opening the database in an external tool, first run `PRAGMA foreign_keys = ON;`. By default SQLite does not enforce foreign keys or the deletes linked to them, so it would not behave like MediaDeck and would leave rows behind in other tables.

## ER diagram

::: diagram db-schema
alt: ER diagram of the MediaDeck database. MediaItems is at the center, connected to the per-type details (ImageFiles, VideoFiles, PdfFiles, ArchiveFiles, FolderGroupFiles), locations (Positions, PositionAddresses), tags (Tags, TagAliases, TagCategories, MediaItemTags), albums (Albums, MediaItemAlbums), view history (MediaItemViewHistories), and custom properties (CustomProperties, CustomPropertyChoices, MediaItemCustomProperties). DbVersions stands alone.
caption: Tables and relationships in database version {version}. Click the diagram to open it at full size. PK is a primary key, FK a foreign key, and UK a unique column. Dashed lines are relationships where the parent is optional (can be NULL).
:::

The ER diagram shows only the main columns. See the table definitions below for every column, constraint, and index.

## Tables

| Table | Primary key | Purpose |
| --- | --- | --- |
| [`MediaItems`](#mediaitems) | `MediaItemId` | Basic information for each file registered in the library |
| [`ImageFiles`](#imagefiles) | `MediaItemId` | Extra information for image files (currently unused) |
| [`VideoFiles`](#videofiles) | `MediaItemId` | Duration, rotation, thumbnail position, and resume position for videos |
| [`PdfFiles`](#pdffiles) | `MediaItemId` | Page number used for the PDF thumbnail |
| [`ArchiveFiles`](#archivefiles) | `MediaItemId` | Entry name used for the archive thumbnail |
| [`FolderGroupFiles`](#foldergroupfiles) | `MediaItemId` | Relative path of the item used for the folder group thumbnail |
| [`Positions`](#positions) | (`Latitude`, `Longitude`) | Latitude/longitude pairs and reverse-geocoded display names |
| [`PositionAddresses`](#positionaddresses) | (`Latitude`, `Longitude`, `SequenceNumber`) | Address hierarchy for a location (country, region, city, and so on) |
| [`Tags`](#tags) | `TagId` | Tag definitions (category, parent tag, name, reading, description) |
| [`TagAliases`](#tagaliases) | (`TagId`, `TagAliasId`) | Tag aliases and their readings |
| [`TagCategories`](#tagcategories) | `TagCategoryId` | Categories used to organize tags |
| [`MediaItemTags`](#mediaitemtags) | (`MediaItemId`, `TagId`) | Join table linking files and tags |
| [`Albums`](#albums) | `AlbumId` | Regular album and smart album definitions |
| [`MediaItemAlbums`](#mediaitemalbums) | (`MediaItemId`, `AlbumId`) | Join table linking files and regular albums |
| [`MediaItemViewHistories`](#mediaitemviewhistories) | `MediaItemViewHistoryId` | History of opened files |
| [`CustomProperties`](#customproperties) | `CustomPropertyId` | Custom property definitions |
| [`CustomPropertyChoices`](#custompropertychoices) | `CustomPropertyChoiceId` | Choices for choice-type custom properties |
| [`MediaItemCustomProperties`](#mediaitemcustomproperties) | (`MediaItemId`, `CustomPropertyId`, `Seq`) | Custom property values set on files |
| [`DbVersions`](#dbversions) | `Id` | Database schema version (single row) |

## Table definitions

Notation used in each table definition:

- Type: SQLite storage class (`INTEGER` / `TEXT` / `REAL`)
- Constraints: `PK` (primary key), `FK` (foreign key), `UK` (single-column unique index), `NOT NULL`, `NULL` (nullable), `AUTOINCREMENT`, `DEFAULT`, `NOCASE` (case-insensitive collation)

### `MediaItems`

Core table storing basic information for each file (or folder group) registered in the library.

- **Primary key**: `MediaItemId`
- **Foreign key**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE NO ACTION`)
- **Indexes**:
  - `IX_MediaItems_FilePath` (`UNIQUE`): `FilePath`
  - `IX_MediaItems_DirectoryPath`: `DirectoryPath`
  - `IX_MediaItems_FullHash`: `FullHash`
  - `IX_MediaItems_Latitude_Longitude`: `Latitude`, `Longitude`
  - `IX_MediaItems_PreHash_IsExists`: `PreHash`, `IsExists`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Media item ID (auto-incremented) |
| `MediaType` | `INTEGER` | `NOT NULL` | Media type. `0`: image, `1`: video, `2`: PDF, `3`: archive, `4`: folder group, `99`: unknown |
| `DirectoryPath` | `TEXT` | `NOT NULL`, `NOCASE` | Full path of the parent folder |
| `FilePath` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Full path of the file (or folder for a folder group). Unique ignoring case |
| `ThumbnailFileName` | `TEXT` | `NULL`, `NOCASE` | Relative path of the thumbnail image (relative to `thumbs/<size>/` in the data folder). `NULL` if not created yet |
| `ThumbnailSize` | `INTEGER` | `NOT NULL` | Size in pixels of the last created normal thumbnail (`0` if none) |
| `LargeThumbnailSize` | `INTEGER` | `NULL` | Size in pixels of the last created large thumbnail (under `thumbs/large/<size>/`). `NULL` if not created yet |
| `ThumbnailSourceFileName` | `TEXT` | `NULL`, `NOCASE` | Relative path of the copied original image assigned as the thumbnail (relative to `thumbnail-sources` in the data folder). `NULL` if none is assigned or kept |
| `Latitude` | `REAL` | `NULL`, `FK` | Latitude in degrees. Paired with `Longitude` to reference `Positions`. `NULL` if no location |
| `Longitude` | `REAL` | `NULL`, `FK` | Longitude in degrees. Paired with `Latitude` to reference `Positions`. `NULL` if no location |
| `Altitude` | `REAL` | `NULL` | Altitude in meters. `NULL` if unavailable |
| `FileSize` | `INTEGER` | `NOT NULL` | File size in bytes (`0` for folder groups) |
| `Rate` | `INTEGER` | `NOT NULL` | Rating. `-1` if unrated, `1`–`5` if rated |
| `IsFavorite` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Whether the item is a favorite (`0`: no, `1`: yes) |
| `UsageCount` | `INTEGER` | `NOT NULL` | Usage count (cumulative number of opens, etc.) |
| `Description` | `TEXT` | `NOT NULL`, `NOCASE` | Description text (empty string if unset) |
| `Width` | `INTEGER` | `NOT NULL` | Image or video width in pixels (`0` if unavailable) |
| `Height` | `INTEGER` | `NOT NULL` | Image or video height in pixels (`0` if unavailable) |
| `PreHash` | `TEXT` | `NULL`, `NOCASE` | Partial hash for duplicate detection (uppercase hex SHA-256 of the first 1 MB). `NULL` if not computed |
| `PreHashUpdatedTime` | `TEXT` | `NULL` | Date and time when `PreHash` was computed (local time). `NULL` if not computed or pending recalculation |
| `FullHash` | `TEXT` | `NULL`, `NOCASE` | SHA-256 hash of the entire file (uppercase hex). Computed only when `PreHash` collides; otherwise `NULL` |
| `FullHashUpdatedTime` | `TEXT` | `NULL` | Date and time when `FullHash` was computed (local time). `NULL` if not computed |
| `CreationTime` | `TEXT` | `NOT NULL` | File system creation time (local time) |
| `ModifiedTime` | `TEXT` | `NOT NULL` | File system last modified time (local time) |
| `LastAccessTime` | `TEXT` | `NOT NULL` | File system last access time (local time) |
| `RegisteredTime` | `TEXT` | `NOT NULL` | Date and time when registered in the library (local time) |
| `LastViewedTime` | `TEXT` | `NULL` | Date and time last opened in MediaDeck (local time). `NULL` if never opened |
| `TakenTime` | `TEXT` | `NULL` | Capture time (EXIF for images, container creation time for videos; local time). `NULL` if unavailable |
| `CameraMake` | `TEXT` | `NULL`, `NOCASE` | Camera manufacturer extracted from metadata. `NULL` if unavailable |
| `CameraModel` | `TEXT` | `NULL`, `NOCASE` | Camera model extracted from metadata. `NULL` if unavailable |
| `LensModel` | `TEXT` | `NULL`, `NOCASE` | Lens model extracted from metadata. `NULL` if unavailable |
| `IsExists` | `INTEGER` | `NOT NULL` | Whether the file (or folder) exists on disk (`0`: missing, `1`: exists) |
| `IsInvalid` | `INTEGER` | `NOT NULL` | Invalid file flag (`0` / `1`). Currently unused (always `0`) |
| `IsAutoGeneratedThumbnail` | `INTEGER` | `NOT NULL` | Whether the thumbnail was auto-generated with the default method (`0`: manual, `1`: auto-generated) |
| `IsUnderFolderGroup` | `INTEGER` | `NOT NULL` | Whether the file is inside a folder group (`0`: no, `1`: yes). Used to hide it from the regular list |
| `IsCloudOnly` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Whether the file contents exist only in the cloud and are not downloaded to this PC (`0`: no, `1`: yes) |
| `HealthStatus` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | File read status. `0`: normal, `1`: read error, `2`: not read yet (cloud-only file registered without downloading) |
| `ErrorMessage` | `TEXT` | `NULL`, `NOCASE` | Error message when reading or downloading failed. `NULL` otherwise |
| `AdditionalInfo` | `TEXT` | `NULL` | JSON column reserved for future expansion. Currently unused |
| `Metadata` | `TEXT` | `NULL` | Metadata JSON read from the file (`{"Entries":[{"Key":"…","Value":"…"}]}`) |

### `ImageFiles`

Extra information for image files (one-to-one with `MediaItems`). Currently no rows are created (reserved for future/compatibility).

- **Primary key**: `MediaItemId`
- **Foreign key**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `Orientation` | `INTEGER` | `NULL` | Image orientation. Currently unused |

### `VideoFiles`

Extra information for video files (one-to-one with `MediaItems`).

- **Primary key**: `MediaItemId`
- **Foreign key**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `Duration` | `REAL` | `NULL` | Video duration in seconds. `NULL` if unavailable |
| `Rotation` | `INTEGER` | `NULL` | Video rotation angle in degrees. `NULL` if not present in metadata |
| `ThumbnailTime` | `REAL` | `NULL` | Playback position (seconds) of the frame used for the thumbnail. `NULL` if a custom image is used or registered before tracking |
| `ResumeTime` | `REAL` | `NULL` | Position (seconds) where playback stopped in the built-in player. `NULL` if never played, short video, or watched near the end |

### `PdfFiles`

Extra information for PDF files (one-to-one with `MediaItems`).

- **Primary key**: `MediaItemId`
- **Foreign key**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `ThumbnailPage` | `INTEGER` | `NULL` | Page number used for the thumbnail (1-based). `NULL` if a custom image is used or registered before tracking |

### `ArchiveFiles`

Extra information for archive files (one-to-one with `MediaItems`).

- **Primary key**: `MediaItemId`
- **Foreign key**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `ThumbnailEntry` | `TEXT` | `NULL`, `NOCASE` | Entry name of the image inside the archive used for the thumbnail. `NULL` if a custom image is used or registered before tracking |

### `FolderGroupFiles`

Extra information for folder groups (one-to-one with `MediaItems`).

- **Primary key**: `MediaItemId`
- **Foreign key**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `ThumbnailItemPath` | `TEXT` | `NULL`, `NOCASE` | Relative path (from the folder group's folder) of the item used for the thumbnail. `NULL` if a custom image is used or registered before tracking |

### `Positions`

Locations keyed by latitude/longitude pairs and their reverse-geocoded display names.

- **Primary key**: (`Latitude`, `Longitude`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `NOT NULL` | Latitude in degrees |
| `Longitude` | `REAL` | `PK`, `NOT NULL` | Longitude in degrees |
| `DisplayName` | `TEXT` | `NULL`, `NOCASE` | Display name for the location. `NULL` if not looked up yet or no match |
| `IsAcquired` | `INTEGER` | `NOT NULL` | Whether address data has been fetched (`0`: not fetched, `1`: fetched) |

### `PositionAddresses`

Address hierarchy entries (country, region, city, etc.) for a location. Locations that have not been looked up have no rows.

- **Primary key**: (`Latitude`, `Longitude`, `SequenceNumber`)
- **Foreign key**: (`Latitude`, `Longitude`) → `Positions`(`Latitude`, `Longitude`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `Latitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Latitude of the location (`Positions.Latitude`) |
| `Longitude` | `REAL` | `PK`, `FK`, `NOT NULL` | Longitude of the location (`Positions.Longitude`) |
| `SequenceNumber` | `INTEGER` | `PK`, `NOT NULL` | Hierarchy order (0-based ascending; `0` is top level such as country, higher values are more specific) |
| `Type` | `TEXT` | `NOT NULL`, `NOCASE` | Administrative division type (for example `country`, `region`, `locality`) |
| `Name` | `TEXT` | `NOT NULL`, `NOCASE` | Place name at that level |

### `Tags`

Tag definitions used in the library. Tags can belong to a category and have a parent tag.

- **Primary key**: `TagId`
- **Foreign keys**:
  - `TagCategoryId` → `TagCategories`(`TagCategoryId`) (`ON DELETE SET NULL`)
  - `ParentTagId` → `Tags`(`TagId`) (`ON DELETE SET NULL`)
- **Indexes**:
  - `IX_Tags_TagName` (`UNIQUE`): `TagName`
  - `IX_Tags_TagCategoryId`: `TagCategoryId`
  - `IX_Tags_ParentTagId`: `ParentTagId`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `TagId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Tag ID (auto-incremented) |
| `TagCategoryId` | `INTEGER` | `NULL`, `FK` | Assigned `TagCategories.TagCategoryId`. `NULL` if uncategorized |
| `ParentTagId` | `INTEGER` | `NULL`, `FK` | Parent `Tags.TagId`. `NULL` for top-level tags |
| `TagName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Tag name. Unique ignoring case |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Reading/phonetic guide for search and autocomplete. `NULL` if unset |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Tag description (empty string if unset) |

### `TagAliases`

Aliases and readings associated with tags.

- **Primary key**: (`TagId`, `TagAliasId`)
- **Foreign key**: `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `TagAliasId` | `INTEGER` | `PK`, `NOT NULL` | Sequence number distinguishing aliases within the same `TagId` (0-based) |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `Tags.TagId` |
| `Alias` | `TEXT` | `NOT NULL`, `NOCASE` | Alias name |
| `Ruby` | `TEXT` | `NULL`, `NOCASE` | Reading of the alias. `NULL` if unset |

### `TagCategories`

Definitions of categories used to group tags.

- **Primary key**: `TagCategoryId`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `TagCategoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Tag category ID (auto-incremented) |
| `TagCategoryName` | `TEXT` | `NOT NULL`, `NOCASE` | Category name |
| `Detail` | `TEXT` | `NOT NULL`, `NOCASE` | Category description (empty string if unset) |

### `MediaItemTags`

Join table representing the many-to-many relationship between media items and tags.

- **Primary key**: (`MediaItemId`, `TagId`)
- **Foreign keys**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `TagId` → `Tags`(`TagId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemTags_TagId`: `TagId`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `TagId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Assigned `Tags.TagId` |

### `Albums`

Definitions of regular albums and smart albums.

- **Primary key**: `AlbumId`
- **Index**:
  - `IX_Albums_Path` (`UNIQUE`): `Path`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `AlbumId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Album ID (auto-incremented) |
| `Path` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Virtual path separated by `/` (for example `Travel/2024/Hokkaido`). Unique ignoring case |
| `CreatedTime` | `TEXT` | `NOT NULL` | Album creation time (UTC) |
| `LastAccessedTime` | `TEXT` | `NOT NULL` | Last time the album was opened (UTC; used for recent albums) |
| `SmartSearchConditionJson` | `TEXT` | `NULL`, `NOCASE` | Search conditions JSON for a smart album (internal format). `NULL` for regular albums |

### `MediaItemAlbums`

Join table linking media items to regular albums. Smart albums do not have rows here.

- **Primary key**: (`MediaItemId`, `AlbumId`)
- **Foreign keys**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `AlbumId` → `Albums`(`AlbumId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_MediaItemAlbums_AlbumId`: `AlbumId`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `AlbumId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Parent `Albums.AlbumId` |
| `AddedTime` | `TEXT` | `NOT NULL` | Time the item was added to the album (UTC) |

### `MediaItemViewHistories`

View history records for media items. One row is appended each time an item is opened.

- **Primary key**: `MediaItemViewHistoryId`
- **Foreign key**: `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
- **Indexes**:
  - `IX_MediaItemViewHistories_MediaItemId`: `MediaItemId`
  - `IX_MediaItemViewHistories_ViewedTime_MediaItemId`: `ViewedTime`, `MediaItemId`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemViewHistoryId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | View history ID (auto-incremented) |
| `MediaItemId` | `INTEGER` | `FK`, `NOT NULL` | Opened `MediaItems.MediaItemId` |
| `ViewedTime` | `TEXT` | `NOT NULL` | Time the item was opened (local time) |
| `ViewSource` | `INTEGER` | `NOT NULL` | Where it was opened. `1`: detail viewer (including full screen and slideshow), `2`: external app, `3`: LAN Web viewer |

### `CustomProperties`

Definitions of user-created custom properties.

- **Primary key**: `CustomPropertyId`
- **Index**:
  - `IX_CustomProperties_PropertyName` (`UNIQUE`): `PropertyName`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `CustomPropertyId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Custom property ID (auto-incremented) |
| `PropertyName` | `TEXT` | `NOT NULL`, `UK`, `NOCASE` | Property name. Unique ignoring case |
| `ValueType` | `INTEGER` | `NOT NULL` | Value type. `0`: Text, `1`: Number, `2`: Date, `3`: Yes/No, `4`: Choice |
| `IsArray` | `INTEGER` | `NOT NULL` | Whether multiple values are allowed per file (`0`: single value, `1`: multiple values) |
| `MinValue` | `REAL` | `NULL` | Minimum allowed numeric value. `NULL` if unlimited or non-numeric type |
| `MaxValue` | `REAL` | `NULL` | Maximum allowed numeric value. `NULL` if unlimited or non-numeric type |
| `SortOrder` | `INTEGER` | `NOT NULL` | Display order (smaller values appear higher) |
| `InputMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Media types that always show an input field even without a value (bit flag sum: `0`: none, `1`: image, `2`: video, `4`: PDF, `8`: archive, `16`: folder group) |
| `UnavailableMediaTypes` | `INTEGER` | `NOT NULL`, `DEFAULT 0` | Media types where values cannot be entered (same bit flags as `InputMediaTypes`; `0` means available for all types) |

### `CustomPropertyChoices`

Choices for choice-type (`ValueType = 4`) custom properties.

- **Primary key**: `CustomPropertyChoiceId`
- **Foreign key**: `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
- **Index**:
  - `IX_CustomPropertyChoices_CustomPropertyId_ChoiceName` (`UNIQUE`): `CustomPropertyId`, `ChoiceName`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `CustomPropertyChoiceId` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Choice ID (auto-incremented) |
| `CustomPropertyId` | `INTEGER` | `FK`, `NOT NULL` | Parent `CustomProperties.CustomPropertyId` |
| `ChoiceName` | `TEXT` | `NOT NULL`, `NOCASE` | Choice name. Unique ignoring case within the same `CustomPropertyId` |
| `SortOrder` | `INTEGER` | `NOT NULL` | Display order of choices (smaller values appear higher) |

### `MediaItemCustomProperties`

Custom property values entered for media items. Files without values have no rows here.

- **Primary key**: (`MediaItemId`, `CustomPropertyId`, `Seq`)
- **Foreign keys**:
  - `MediaItemId` → `MediaItems`(`MediaItemId`) (`ON DELETE CASCADE`)
  - `CustomPropertyId` → `CustomProperties`(`CustomPropertyId`) (`ON DELETE CASCADE`)
  - `CustomPropertyChoiceId` → `CustomPropertyChoices`(`CustomPropertyChoiceId`) (`ON DELETE CASCADE`)
- **Indexes**:
  - `IX_MediaItemCustomProperties_CustomPropertyId_MediaItemId`: `CustomPropertyId`, `MediaItemId`
  - `IX_MediaItemCustomProperties_CustomPropertyChoiceId_MediaItemId`: `CustomPropertyChoiceId`, `MediaItemId`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `MediaItemId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `MediaItems.MediaItemId` |
| `CustomPropertyId` | `INTEGER` | `PK`, `FK`, `NOT NULL` | Target `CustomProperties.CustomPropertyId` |
| `Seq` | `INTEGER` | `PK`, `NOT NULL` | Sequence number for multiple values within the same file and property (gaps may appear after deleting choices) |
| `Value` | `TEXT` | `NULL`, `NOCASE` | Value for Text and Date types (dates formatted as `yyyy-MM-dd`). `NULL` for other types |
| `NumberValue` | `REAL` | `NULL` | Value for Number and Yes/No types (`1` and `0` for Yes/No). `NULL` for other types |
| `CustomPropertyChoiceId` | `INTEGER` | `NULL`, `FK` | Selected `CustomPropertyChoices.CustomPropertyChoiceId` for Choice type. `NULL` for other types |

### `DbVersions`

Stores the database schema version (normally a single row with `Id = 1`).

- **Primary key**: `Id`

| Column | Type | Constraints | Description |
| --- | --- | --- | --- |
| `Id` | `INTEGER` | `PK`, `NOT NULL`, `AUTOINCREMENT` | Record ID (uses the fixed value `1`) |
| `Version` | `INTEGER` | `NOT NULL` | Current database version number (latest is `20`) |

## Columns stored as JSON

| Column | Contents |
| --- | --- |
| `MediaItems.Metadata` | Metadata read from the file, in the form `{"Entries":[{"Key":"…","Value":"…"}]}`. All values are strings. It is rewritten when you reread it with **Update metadata only** |
| `MediaItems.AdditionalInfo` | Not used at the moment |
| `Albums.SmartSearchConditionJson` | Search conditions of a smart album. `NULL` means a regular album. The format is internal to MediaDeck and can change between versions, so do not edit it. Smart albums have no rows in `MediaItemAlbums`; their files are gathered by the search conditions |

## Value formats

- Strings are compared without regard to case (collation `NOCASE`). The same comparison applies to the uniqueness of tag names, file paths, album paths, custom property names, and choice names.
- Dates and times are strings in the form `2026-12-21 13:45:00.1234567`.
- Timestamps in `MediaItems` and `MediaItemViewHistories.ViewedTime` are stored in local time, whereas `Albums.CreatedTime`, `Albums.LastAccessedTime`, and `MediaItemAlbums.AddedTime` are stored in UTC.
- Boolean values are 0 and 1.

## Keeping the data consistent

- Delete files and tags from within MediaDeck whenever you can. If you delete a row from `MediaItems` with foreign keys enabled, its links to tags, albums, custom properties, and view history and its per-type rows are deleted too, but the thumbnail images in `thumbs` and the original images in `thumbnail-sources` remain.
- Do not change `Version` in `DbVersions`. MediaDeck reads this value at every startup to decide whether to update the database structure.
- When you finish editing, check that `PRAGMA integrity_check;` returns `ok` and that `PRAGMA foreign_key_check;` returns nothing.
- If MediaDeck no longer starts, keep it closed, delete `pix.db`, `pix.db-wal`, and `pix.db-shm` from the data folder, and put your backup files back. Details of startup errors are written to `log` in the data folder.

## MediaDeck updates and the database version

Updating MediaDeck may add tables or columns. When it does, MediaDeck first makes a backup of the old structure (`pix.db.bak-v<version>-<date>`) at startup and then updates the structure. You can check the current version with `SELECT Version FROM DbVersions;`. To protect your data, a database updated by a newer MediaDeck cannot be opened by an older MediaDeck.

| Version | Change |
| --- | --- |
| 2 | Added indexes to `MediaItems` for lookups by folder and hash |
| 3 | Added the large thumbnail size (`LargeThumbnailSize`) to `MediaItems` |
| 4 | Merged duplicate tag names and made tag names in `Tags` unique |
| 5 | Added capture information columns (such as `TakenTime`) to `MediaItems` |
| 6 | Added the parent tag (`ParentTagId`) to `Tags` |
| 7 | Added smart album search conditions (`SmartSearchConditionJson`) to `Albums` |
| 8 | Added file read status (`HealthStatus`, `ErrorMessage`) to `MediaItems` |
| 9 | Added the thumbnail playback position (`ThumbnailTime`) to `VideoFiles` |
| 10 | Added `PdfFiles` and `ArchiveFiles` |
| 11 | Added `FolderGroupFiles` |
| 12 | Added the position where playback was stopped (`ResumeTime`) to `VideoFiles` |
| 13 | Added last viewed time (`LastViewedTime`) to `MediaItems` and added the view history table (`MediaItemViewHistories`) |
| 14 | Added favorite (`IsFavorite`) to `MediaItems` |
| 15 | Added the custom property tables (`CustomProperties`, `CustomPropertyChoices`, `MediaItemCustomProperties`) |
| 16 | Removed `PositionNameDetails` and the `BoundingBox*` columns from `Positions`, and changed the primary key of `PositionAddresses` to use `SequenceNumber` |
| 17 | Added `InputMediaTypes` to `CustomProperties` for media types that always show an input field even without a value |
| 18 | Added the relative path of the original image assigned as the thumbnail (`ThumbnailSourceFileName`) to `MediaItems` |
| 19 | Added `UnavailableMediaTypes` to `CustomProperties` for media types where values cannot be entered |
| 20 | Added the cloud-only status (`IsCloudOnly`) to `MediaItems` |

A database updated from an older version may differ slightly from a newly created one in the details of constraints and indexes. Check the exact definitions with `SELECT sql FROM sqlite_master;`.
