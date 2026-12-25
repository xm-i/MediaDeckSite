---
title: Details, ratings, and notes
description: What the detail pane shows, editing ratings and descriptions, date taken and camera, and fixing read errors.
---

# Details, ratings, and notes

The detail pane on the right shows information about the selected files. Edit ratings, descriptions, and tags here.

## What it shows

::: figure docs-detail-pane
alt: The detail pane with file information, rating, description, and tags. On the right, the same pane with the metadata expanded
caption: 'The detail pane (right: with the metadata expanded)'
items:
  - Rating
  - File
  - 'Properties (date taken, camera, and more)'
  - Metadata
  - Description
  - Tags
:::

| Item            | Description                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------- |
| **Rating**      | Select to set it                                                                                    |
| **File**        | File name and location                                                                              |
| **Usage count** | How many times you opened the file from MediaDeck                                                   |
| **Properties**  | Date created, modified, accessed, added, and taken, camera, lens, file size, and resolution         |
| **Metadata**    | Expand it to see EXIF, the format, codecs, and duration of videos, the page count of PDFs, and more |
| **Description** | A free-form note. Search it with `prop.Description`                                                 |
| **Tags**        | See [Tags](/docs/tags)                                                                              |

Changes are saved right away. Select several files to change their rating or tags together (the description can only be edited when a single file is selected). Properties that differ between them are shown as totals, ranges, or a count for each value.

## Date taken and camera

- The date taken comes from EXIF for images and from the creation date stored in the file for videos.
- If a file has none, it stays empty (MediaDeck does not fill it in with the file's own dates).
- You can sort, group, and search by date taken, camera, and lens (for example `prop.TakenTime` or `prop.CameraModel`).

## Reading metadata again

After editing a file, choose **Update metadata only** in its right-click menu to read it again. A location you set by hand on the map is kept.

## Read errors

Broken files and archives whose contents cannot be read are still added, without a thumbnail, and a notification tells you about them. The detail pane shows **Read error** with these buttons:

- **Reanalyze**: reads the file again, for example after updating to a version with better support.
- **Open file location**: shows the file in File Explorer.

Find files with read errors with `prop.HealthStatus`.
