---
title: Map
description: Seeing where photos were taken, finding files by map area, and setting a location for files without one.
---

# Map

Switch to **Map** in the status bar to see photos and videos with location data at the place they were taken.

## Location data

- Locations are read from each file's metadata (GPS data) when it is added.
- Map images are loaded from OpenStreetMap.
- For files without a location, set one by hand (see "Setting a location" below).

## Browsing the map

- Files close to each other are grouped into one pin (a cluster) that splits as you zoom in.
- The current search and filters apply to the map too. For example, select the album "Travel/2024" to see only the photos from that trip.

::: figure docs-map
alt: The map view with photo pins clustered by location
items:
  - Cluster (the number is the item count)
  - List items in this area
:::

## List items in this area

Move the map and select **List items in this area**. A "Map area" condition for the visible area is added to the search bar and the view switches to the grid. Remove the condition to go back.

## Setting a location

You can set a location for files that have none, or fix one that is wrong.

- Select files, right-click the map, and choose **Set location of N selected items here**.
- Or drop files onto the map at **Set location here** (for example, dragged from the grid in another window).

::: figure docs-map-set-location
alt: The map right-click menu with “Set location of 3 selected items here”
:::

::: note
A location you set is stored only in the MediaDeck library; your files are not changed. It is kept when you update the metadata.
:::
