---
title: Settings
description: Every page of the Settings window, and changing where your library is stored.
---

# Settings

Open it from **Menu** &gt; **Settings**. Changes are saved right away.

## Environment

::: figure docs-settings
alt: 'The Environment page of the Settings window: theme, accent color, and background effect'
:::

- **Theme**: Use system setting, Light, or Dark
- **Accent color**: Use Windows setting, Muted blue, Slate, Sage teal, or Soft indigo. Used for selections and primary buttons
- **Background effect**: the transparency effect of windows (Mica or Acrylic)
- **Open data folder**: opens the folder where settings and the database are stored
- **Check for updates automatically**: checks at startup and every 6 hours while running, and tells you with a notification and a title bar button. You can update from inside the app

## UI

- **Show close button on tabs**: turn it off to avoid closing tabs by accident
- **Show sorting / grouping / filters in the toolbar**: items turned off appear in the left pane
- **Resume where you left off** (**Video playback**): remembers where you stopped in videos 5 minutes or longer and resumes from there next time (videos stopped near the end or shorter than 5 minutes start from the beginning). When turned off, videos always play from the beginning and positions are not saved
- **Preview videos on hover** (**Video playback**): hovering briefly over a video in grid view plays a muted preview from its thumbnail position. Moving left or right scrubs through the video, and moving away stops it
- **Move to the next file after rating** (**Rating**): advances to the next file automatically after rating with a number key in the detail viewer or full screen (does not advance during a slideshow)

## Language & region

Choose the system default or one of 11 languages in **Display language**. The change takes effect after restarting the app.

## Scan

**File extensions to scan** lists the extensions and media types MediaDeck scans. Use **Add extension** to add an extension (for example `.mp4`) with its media type.

## Thumbnails

- **Small thumbnail size (px)**: the long side of thumbnails in lists
- **Create large thumbnails (non-image media)**: also creates high-resolution thumbnails for videos, PDFs, archives, and more (images always use the original file)
- **Large thumbnail size (px)**

Changes apply to thumbnails created from now on. Recreate existing ones with [Regenerate thumbnails](/docs/tools).

## Search

- **Initial load count**: how many items are shown first
- **Incremental load count**: how many are added each time after that
- **Maximum load count**: the most items shown

## External programs

Use **Add program** to register apps that open files of a media type (for example, open videos in VLC).

- **Tool name** and **Path**: the display name and the program
- **Arguments**: if empty, `"{path}"` is passed
- **Arguments with position**: used by "from thumbnail position" and "from thumbnail page"
- **Default**: when on, this app is used to open that media type

| Placeholder   | Description                                                                               |
| ------------- | ----------------------------------------------------------------------------------------- |
| `{path}`      | Full file path (wrapped in double quotes automatically)                                   |
| `{dir}`       | Parent folder path (wrapped in double quotes automatically)                               |
| `{name}`      | File name with extension (e.g. photo.jpg)                                                 |
| `{namenoext}` | File name without extension (e.g. photo)                                                  |
| `{ext}`       | Extension, including the dot (e.g. .jpg)                                                  |
| `{seconds}`   | Start position in seconds (e.g. 83.5) *Arguments with position only                       |
| `{ms}`        | Start position in milliseconds (e.g. 83500) *Arguments with position only                 |
| `{time}`      | Start position as hours:minutes:seconds (e.g. 00:01:23.500) *Arguments with position only |
| `{page}`      | Start page, counting from 1 (e.g. 12) *Arguments with position only                       |

## Changing where your library is stored

Open the folder where settings, state files, thumbnails, and the database are stored with **Open data folder** in Settings under **Environment** &gt; **Data** (the portable version uses `%AppData%\MediaDeck` by default; the Microsoft Store version stores them in its Store app data folder). With the portable version, start MediaDeck with `--base` to use another folder.

`MediaDeck.exe --base C:\MediaDeckData`
