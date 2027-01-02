---
title: Database structure
description: Tables and ER diagram of the SQLite database that stores your MediaDeck library, and what to watch for when viewing or editing it directly with other tools.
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

## Tables

| Table | Contents |
| --- | --- |
| `MediaItems` | One row per file registered in the library: path, size, resolution, dates, rating, favorite, description, hashes, location, and more |
| `ImageFiles` / `VideoFiles` / `PdfFiles` / `ArchiveFiles` / `FolderGroupFiles` | Extra information per type (one-to-one with `MediaItems`, such as the playback position, page, or inner file used for the thumbnail, and where video playback was stopped) |
| `Positions` | Locations (a latitude and longitude pair) and their display names |
| `PositionAddresses` | Address hierarchy for a location (country, prefecture/state, city, and so on; locations that have not been looked up have no rows) |
| `Tags` | Tags (name, reading, description, category, parent tag) |
| `TagAliases` | Tag aliases and their readings |
| `TagCategories` | Tag categories |
| `MediaItemTags` | Which tags are on which files |
| `Albums` | Albums (path, creation time, and search conditions for smart albums) |
| `MediaItemAlbums` | Which files are in which albums (with the time added) |
| `MediaItemViewHistories` | View history (time viewed `ViewedTime` and source `ViewSource`) |
| `CustomProperties` | Custom property definitions (name, value type, whether multiple values are allowed, numeric range, target media types for display and availability, and more) |
| `CustomPropertyChoices` | Choices for choice-type custom properties |
| `MediaItemCustomProperties` | Custom property values set on files (files without a value have no rows) |
| `DbVersions` | The database version (a single row) |

The main columns of `MediaItems` are as follows.

| Column | Contents |
| --- | --- |
| `MediaType` | Type. 0: image, 1: video, 2: PDF, 3: archive, 4: folder group, 99: unknown |
| `FilePath` / `DirectoryPath` | Full path of the file and its parent folder. `FilePath` is unique, ignoring case |
| `Rate` / `IsFavorite` / `UsageCount` / `Description` | Rating, favorite (0 / 1), usage count, and description |
| `TakenTime` / `CreationTime` / `ModifiedTime` / `RegisteredTime` / `LastViewedTime` | Date taken, created, modified, registered, and last viewed |
| `Latitude` / `Longitude` | Location. Points to a row in `Positions`. NULL if there is no location |
| `IsExists` / `IsCloudOnly` | Whether the file can be found (0 / 1), and whether its contents are only in the cloud and not downloaded to this PC (0 / 1) |
| `HealthStatus` / `ErrorMessage` | Whether the file could be read (0: normal, 1: read error, 2: not read yet) and the error details |
| `ThumbnailFileName` / `ThumbnailSourceFileName` | Where the thumbnail image is (a path relative to `thumbs` in the data folder), and where the original image assigned as the thumbnail is (a path relative to `thumbnail-sources` in the data folder; NULL if none is assigned or kept) |

In `Tags`, `ParentTagId` is the `TagId` of the parent tag, or NULL for a top-level tag.

In `CustomProperties`, `ValueType` is the value type (0: Text, 1: Number, 2: Date, 3: Yes/No, 4: Choice), and `InputMediaTypes` and `UnavailableMediaTypes` store target media types as bit flags (1: image, 2: video, 4: PDF, 8: archive, 16: folder group). In `MediaItemCustomProperties`, text and dates (`yyyy-MM-dd`) are stored in `Value`, numbers and Yes/No (0 / 1) in `NumberValue`, and choices in `CustomPropertyChoiceId`.

## Columns stored as JSON

| Column | Contents |
| --- | --- |
| `MediaItems.Metadata` | Metadata read from the file, in the form `{"Entries":[{"Key":"…","Value":"…"}]}`. All values are strings. It is rewritten when you reread it with **Update metadata only** |
| `MediaItems.AdditionalInfo` | Not used at the moment |
| `Albums.SmartSearchConditionJson` | Search conditions of a smart album. NULL means a regular album. The format is internal to MediaDeck and can change between versions, so do not edit it. Smart albums have no rows in `MediaItemAlbums`; their files are gathered by the search conditions |

## Value formats

- Strings are compared without regard to case (collation `NOCASE`). The same comparison applies to the uniqueness of tag names, file paths, album paths, custom property names, and choice names.
- Dates and times are strings in the form `2026-12-21 13:45:00.1234567`.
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
