---
title: Tools
description: Duplicate File Finder, reviewing file changes, choosing and regenerating thumbnails, and Statistics.
---

# Tools

## Duplicate File Finder

**Menu** &gt; **Duplicate File Finder** finds files with identical content, even when their names differ.

1. Choose how to **Compare by**. **First 1 MB (fast)** is quicker but may occasionally treat different files as the same. **Whole file (accurate)** is exact.
2. Select **Start detection** to see the duplicate groups and how much space the duplicates take.
3. Move the copies you don't need to the Recycle Bin right there.

The hashes used for comparison are calculated in the background. Files whose hash has not been calculated yet are not included.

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
- **Recreate the same way as the current thumbnails**: uses the same frame, page, or image as each current thumbnail (useful after changing the thumbnail size).
- **Retry files with read errors**: also tries files that could not be read before.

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

## Background tasks and logs

- **Background tasks** in the status bar shows the progress of adding files, updating metadata, calculating hashes, and more.
- When errors are logged, their count appears in the status bar. Select it to open the **Log console** (also in **Menu** &gt; **Help**).
