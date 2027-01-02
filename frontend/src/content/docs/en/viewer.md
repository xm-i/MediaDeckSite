---
title: Detail viewer
description: Zoom, full screen, slideshows, video controls and resume playback, paging through PDFs and archives, side-by-side comparison, and opening files in other apps.
---

# Detail viewer

Switch to **Detail** in the status bar to see the selected file large, with a strip of thumbnails (the filmstrip) below.

## Basics

::: figure docs-detail-viewer
alt: The detail view with a large preview and the filmstrip below
items:
  - Preview
  - Filmstrip
  - Slideshow
:::

- Press <kbd>←</kbd> / <kbd>→</kbd> for the previous or next file.
- Turn the mouse wheel over an image to zoom in or out, and drag to pan while zoomed in. Double-click to toggle between fit and actual size (or 2× if the image is smaller than the viewport). Turn the mouse wheel over the filmstrip to scroll through the thumbnails.
- Press <kbd>F11</kbd> for a full screen preview (the sidebar and search bar are hidden). Press <kbd>F11</kbd> or <kbd>Esc</kbd> to exit.

## Slideshow

Select the slideshow button or press <kbd>F5</kbd> to start a full screen slideshow from the current file.

- Move the mouse to show the control bar. Choose the interval (seconds) and random order; your choices are remembered.
- Press <kbd>Space</kbd> to pause or resume, and <kbd>Esc</kbd> to end it.

## Videos

The control bar below a video has the most used buttons.

| Control                                                | Notes                                                                        |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| **Play / Pause**                                       |                                                                              |
| **Play from beginning**                                | Plays from the start even if a resume position is saved                      |
| **Skip back 10 seconds** / **Skip forward 10 seconds** | <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>Shift</kbd>+<kbd>→</kbd> skip 5 seconds |
| **Playback speed**, **Mute**                           | Volume and mute carry over to the next video                                 |

For videos 5 minutes or longer, MediaDeck remembers where you stopped and resumes from there next time (videos stopped within the first 10 seconds or near the end start from the beginning). The position is shared with the Web viewer. You can turn this off in Settings under **UI** &gt; **Video playback**.

**More options** (…) has:

::: figure docs-video-controls
alt: The video control bar and the More options menu
:::

- **Loop** and A-B repeat (**Set point A** / **Set point B**)
- **Audio track** and **Subtitles**
- **Set current frame as thumbnail**
- **Save still image** (saved as PNG in your `Pictures\MediaDeck` folder)

## PDFs and archives

- View PDF pages and images inside ZIP, 7z, and RAR archives one page at a time. Turn pages with <kbd>PageUp</kbd> / <kbd>PageDown</kbd> or the mouse wheel (<kbd>←</kbd> / <kbd>→</kbd> still move between files). The current page number appears at the bottom right.
- **Show from thumbnail page** in the right-click menu opens a file at the page used for its thumbnail.

## Compare side by side

Select 2 to 4 images in grid or list view, right-click, and choose **Compare side by side** to inspect them together.

- Below each image, MediaDeck shows the file name, resolution, file size, rating, and date taken, highlighting the largest resolution and file size.
- **Sync zoom and pan** is on by default: zooming (with the mouse wheel or double-click) or dragging one image moves the others to match. Turn it off to move images individually; turning it back on keeps the offset as they move together.
- Click an image or press <kbd>←</kbd> / <kbd>→</kbd> to switch the active image, rate it with number keys (<kbd>1</kbd>–<kbd>5</kbd>, <kbd>0</kbd>), or edit its tags and description in the detail pane.
- Use **Remove from comparison** on an image to narrow down candidates one by one (the file itself is not deleted). Remove the last image, press <kbd>Esc</kbd>, or select **Close** at the top right to finish comparing.

## Opening files in other apps

You can also open files in apps registered under **External programs** in Settings. For apps with **Arguments with position**, use **Open with &lt;tool name&gt; from thumbnail position** or **from thumbnail page** (or "Open with external program..." if no tool name is set) to open a video at a point in time, or a PDF or archive at a page (see [Settings](/docs/settings)).
