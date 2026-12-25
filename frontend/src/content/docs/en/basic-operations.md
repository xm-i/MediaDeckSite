---
title: The main window
description: The parts of the main window, tabs and windows, the four views, and opening, copying, renaming, moving, and deleting files.
---

# The main window

## Parts of the window

::: figure docs-main-window
alt: 'The MediaDeck main window: the folder list on the left, a grid of thumbnails in the middle, and the detail pane on the right'
items:
  - Tabs
  - Menu
  - 'Left pane (folders, albums, tags)'
  - 'Toolbar (search bar, Sort, Group by, Filter)'
  - Viewer
  - Detail pane
  - 'Status bar (view switcher, thumbnail size)'
:::

| Area            | What it shows                                                                                                               |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Title bar**   | Tabs, **File changes (N)** and **Update** notices (only when there is something to show), and the **Menu** button           |
| **Left pane**   | Lists of **folders**, **albums**, and **tags**. What you select there sets what is shown                                    |
| **Toolbar**     | The search bar, **Sort**, **Group by**, and **Filter**                                                                      |
| **Viewer**      | The results, in grid, list, detail, or map view                                                                             |
| **Detail pane** | Information about the selected files, rating, description, and tags                                                         |
| **Status bar**  | Item count and search time, view switcher, thumbnail size, **View** (information shown on thumbnails), and background tasks |

Drag the borders between panes to resize them. You can hide or show the left pane and detail pane using the button at the top of each pane or with <kbd>Ctrl</kbd>+<kbd>B</kbd> (left pane) and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> (detail pane). When hidden, reopen them from the buttons along the window edges. You can move Sort, Group by, and Filter to the left pane in Settings under **UI** &gt; **Toolbar**.

**Menu** holds Tag Manager, Folder Manager, Duplicate File Finder, Statistics, Web viewer, Maintenance, Settings, Help (About MediaDeck, License information, Send feedback, Log console), and Exit.

## Tabs and windows

- Press <kbd>Ctrl</kbd>+<kbd>T</kbd> for a new tab and <kbd>Ctrl</kbd>+<kbd>W</kbd> to close one. A new tab starts with the state of the tab you used last.
- Each tab keeps its own search, sort, filter, grouping, view, pane sizes, and expanded tree items, and they are restored the next time you start MediaDeck. Window position and size are also remembered and restored on the next launch.
- Drag tabs to reorder them, move them to another window's tab bar, or pull them out of the window to detach them into a new window.
- Rename a tab by right-clicking it and choosing **Rename tab**, double-clicking the tab, or pressing <kbd>F2</kbd> with the tab selected.
- Right-click a tab to **Rename tab**, **Move tab to new window**, **Move tab to another window**, or **Close tab**.
- When you close a window that still has tabs, you can move them to another window or close them.
- To avoid closing tabs by accident, hide the close button in Settings under **UI** &gt; **Tabs** (you can still close tabs from the right-click menu).

## The four views

Switch between them with the buttons in the status bar.

| View       | What it shows                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------- |
| **Grid**   | Thumbnails. Change their size in the status bar, and use **View** to show an overlay or details on them |
| **List**   | A table of file name, resolution, size, date created, and rating                                        |
| **Detail** | A large preview with a strip of thumbnails below. See [Detail viewer](/docs/viewer)                     |
| **Map**    | Files with location data on a map. See [Map](/docs/map)                                                 |

In grid view, hover over a video briefly to play a muted preview starting from its thumbnail position. Move the cursor left or right to scrub through the video, and move it away to stop (turn this off in Settings under **UI** &gt; **Video playback**).

Large results load in batches. Select **Load more** at the end of the list to show more (change the batch sizes in Settings under **Search**).

## Opening files

- Press <kbd>Enter</kbd> or double-click to open a file in the default external program set for its media type, or, if none is set, in the app Windows associates with it (a folder group opens its folder inside MediaDeck).
- To view files inside MediaDeck, switch to the [Detail](/docs/viewer) view.
- Other apps registered under [External programs](/docs/settings) appear directly in the right-click menu as **Open with &lt;tool name&gt;** (or **Open with external program** if the tool name is empty).
- **Play from thumbnail position** (videos) and **Show from thumbnail page** (PDFs and archives) open a file at the point used for its thumbnail.

## Working with files

Right-click a file, or several selected files, for these actions.

| Action                                       | What it does                                                                                                                  |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Open file location**                       | Opens File Explorer with the file selected                                                                                    |
| **Copy file path**, **Copy file**            | Paste into other apps                                                                                                         |
| **Copy image**                               | Copies the image itself to the clipboard                                                                                      |
| **Rename...** (<kbd>F2</kbd>)                | Renames the file. Its rating and tags are kept                                                                                |
| **Move to...**                               | Choose a destination from your library folders (only within the library)                                                      |
| **Move to Recycle Bin**                      | Moves the file to the Windows Recycle Bin. You can restore the file, but its tags and other information in MediaDeck are lost |
| **Remove from library** (<kbd>Delete</kbd>)  | Removes the file from the library. The file itself is kept                                                                    |

There are also **Add to album**, **Compare side by side** (when 2 to 4 images are selected; see [Detail viewer](/docs/viewer)), **Regenerate thumbnail**, **Update metadata only**, and **Reanalyze**. Drag files to File Explorer or another app to copy them.

::: figure docs-context-menu
alt: The right-click menu of a file
caption: The right-click menu of a file
:::

## Drop files to add them

Drop files or folders from File Explorer onto the viewer to add them. If they are outside your library folders, MediaDeck asks whether to add the folder (for a file, the folder that contains it) to your library, then adds and scans it.

## Back and forward

Every change to the search is kept in a history. Go back with <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> or the back and forward buttons on your mouse.
