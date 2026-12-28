---
title: Tools
description: Duplicate File Finder, reviewing file changes, choosing and regenerating thumbnails, Statistics, and Maintenance (backups and restore).
---

# Tools

## Duplicate File Finder

**Menu** &gt; **Duplicate File Finder** finds files with identical content, even when their names differ.

1. Choose how to **Compare by**. **First 1 MB (fast)** is quicker but may occasionally treat different files as the same. **Whole file (accurate)** is exact.
2. Select **Start detection** to see the duplicate groups and how much space the duplicates take. When you select a group, identical files appear side by side as cards with thumbnails and details (folder, resolution, modified date, rating, tag count, and usage count). Highlighted rows show the oldest modified date, highest rating, most tags, and highest usage count in the group to help you choose which file to keep.
3. On each card, you can open the file, show it in File Explorer, or move it to the Recycle Bin.

The hashes used for comparison are calculated in the background. Files whose hash calculation has not finished yet are not included.

::: figure docs-duplicates
alt: The Duplicate File Finder listing groups of identical files
:::

## Review file changes

When files are moved, renamed, deleted, or added outside MediaDeck (for example in File Explorer), **File changes (N)** appears in the title bar. Select it to open **Review file changes**.

- Use **Show** to switch between all, moved, deleted, renamed, and added.
- For each item, choose **Apply** (update the library to match) or **Ignore**. **Apply all shown** and **Ignore all shown** handle them together.
- When you apply a move or rename, tags and ratings are kept.

::: figure docs-file-sync
alt: The Review file changes window listing added, moved, and renamed files
:::

## Choosing a thumbnail

Right-click one file and choose **Regenerate thumbnail** to open **Select thumbnail**.

- Videos: seek to a frame and select **Regenerate** (<kbd>,</kbd> <kbd>.</kbd> move one frame, <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> one second)
- PDFs: enter a page number
- Archives: choose an image inside
- Folder groups: choose an item inside
- For any type, **Browse for image...** lets you use any image

Check the new thumbnail, then select **Save**.

::: figure docs-thumbnail-picker
alt: The Select thumbnail window with a video preview and the current and new thumbnails
:::

## Regenerating thumbnails in bulk

Select several files and choose **Regenerate thumbnail** to open **Regenerate thumbnails**.

- Set how thumbnails are made for each media type, such as the video position or PDF page.
- **Recreate the same way as the current thumbnails**: recreates each thumbnail from the same video position, PDF page, archive image, or folder group item as the current thumbnail (useful after changing the thumbnail size). Thumbnails set from another image file are skipped (however, thumbnails created in v1.2.0 or earlier—even if manually chosen or set from another image file—are automatically generated using the same default method as when the file is first added to the library).
- **Retry files with read errors**: also tries files that could not be read before.

Processing continues in the background even if you close the window. Check progress or reopen the window from **Background tasks** in the status bar.

::: figure docs-bulk-thumbnail-picker
alt: 'The Regenerate thumbnails window: target files on the left, and settings by media type on the right'
:::

## Statistics

**Menu** &gt; **Statistics** shows what is in your library.

- **Items to organize**: counts of files with no tags, no rating, and file not found
- **Count and size by type**
- **Count by year taken** (files with no date taken are also counted at the end)
- **Tag usage (top 30)**

Select an item to replace the search in the current tab of the main window with it ("No date taken" cannot be clicked). For example, select "No tags" to list the files you have not tagged yet.

::: figure docs-statistics
alt: 'The Statistics window: items to organize, count by type, by year taken, and tag usage'
:::

## Maintenance

In **Menu** &gt; **Maintenance**, you can create, restore, and delete backups of the database containing your tags, ratings, albums, and more (settings, thumbnails, and the original media files are not included).

- **Back up now**: creates a database backup at the current moment while MediaDeck stays running.
- **Automatic backups**: created automatically before an update changes the database structure and before restoring a backup. Backups are not removed automatically; use **Delete** to move ones you no longer need to the Recycle Bin.
- **Restore**: select **Restore** on a backup and confirm to restart MediaDeck and return to that state. The current database is backed up automatically first so you can go back later (backups created by a newer version of MediaDeck cannot be restored by an older version).

## Background tasks and logs

- **Background tasks** in the status bar shows the progress of adding files, updating metadata, calculating hashes, regenerating thumbnails in bulk, and more.
- When errors are logged, their count appears in the status bar. Select it to open the **Log console** (also in **Menu** &gt; **Help**). Select rows in the log console and press <kbd>Ctrl</kbd>+<kbd>C</kbd> to copy them.
