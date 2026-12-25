---
title: Getting started
description: What MediaDeck is, requirements, installation, adding folders, supported files, and where your library is stored.
---

# Getting started

MediaDeck is a Windows app that turns the folders of photos, videos, PDFs, and archives on your PC into a library you can search and organize. Your files are never moved, copied, or uploaded, and the library (database and thumbnails) stays on your PC.

## Requirements

- Windows 10 version 1809 or later, or Windows 11
- x64 or ARM64
- Display languages: English, Japanese, Simplified Chinese, Traditional Chinese, Korean, German, Spanish, French, Brazilian Portuguese, Russian, and Italian

## Install

Choose either one. Both have the same features and update themselves in the app.

- **Microsoft Store (recommended)**: install it from the [Microsoft Store](https://apps.microsoft.com/detail/9p4g7d3p2xm4).
- **Portable**: download the zip from the [Download](/download) page, extract it anywhere, and run `MediaDeck.exe`. SmartScreen may warn you the first time (select "More info", then "Run anyway").

## Add your folders

1. Open **Menu** at the right of the title bar and choose **Folder Manager**.
2. Select **Add** and choose a folder with your photos or videos.
3. Scanning starts in the background. "Background tasks" in the status bar shows the progress, and files appear in the list as soon as they are added.

Once your folders are added, search from the search bar or add tags in the detail pane. Read [The main window](/docs/basic-operations) next.

::: figure docs-folder-manager
alt: Folder Manager window with the list of library folders and folder settings
items:
  - Add
  - Scan all
  - 'Folder settings (Group subfolders, Scan automatically on startup)'
:::

## Supported files

| Type         | Formats                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| **Images**   | JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm, and more |
| **Videos**   | MP4, MKV, AVI, MOV, WebM, WMV, and other formats FFmpeg can read                                         |
| **PDF**      | Page previews and thumbnails                                                                             |
| **Archives** | ZIP, 7z, RAR (an image inside is used as the thumbnail, and you can turn the pages in the detail viewer) |

::: note
WebP, PSD, camera RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z, and RAR are included by default for new installs only. If you have updated from an earlier version, or want to scan other formats (such as ICO, PCX, or Netpbm), add their extensions in Settings under **Scan** &gt; **File extensions to scan**.
:::

## Where your library is stored

Open the folder where settings, state files, thumbnails, and the database are stored with **Open data folder** in Settings under **Environment** &gt; **Data** (the portable version uses `%AppData%\MediaDeck` by default; the Microsoft Store version stores them in its Store app data folder).

With the portable version, start MediaDeck with `--base` and a folder to keep the library somewhere else (`--base=<path>` and `/base:<path>` also work).

`MediaDeck.exe --base C:\MediaDeckData`
