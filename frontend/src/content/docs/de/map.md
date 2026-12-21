---
title: Karte
description: 'Aufnahmeorte auf der Karte ansehen, Dateien über den Kartenausschnitt finden und Fotos ohne Standortdaten einen Ort zuweisen.'
---

# Karte

Wechseln Sie in der Statusleiste zu **Karte**, um Fotos und Videos mit Standortdaten an ihrem Aufnahmeort anzuzeigen.

## Standortdaten

- Standortdaten werden beim Hinzufügen aus den Metadaten der Datei (GPS-Daten) ausgelesen.
- Die Kartenbilder werden von OpenStreetMap geladen.
- Für Dateien ohne Standortdaten können Sie manuell einen Ort festlegen (siehe „Ort festlegen“ unten).

## Auf der Karte stöbern

- Nahe beieinander liegende Dateien werden zu einer Markierung (Cluster) zusammengefasst und beim Vergrößern aufgeteilt.
- Die aktuellen Suchbedingungen und Filter gelten auch auf der Karte. Wenn Sie z. B. das Album „Reisen/2024“ auswählen, erscheinen nur die Fotos dieser Reise auf der Karte.

::: figure docs-map
alt: Kartenansicht mit nach Ort gruppierten Fotomarkierungen
items:
  - Cluster (die Zahl gibt die Elementanzahl an)
  - Diesen Bereich auflisten
:::

## Diesen Bereich auflisten

Verschieben Sie den Kartenausschnitt und klicken Sie auf **Diesen Bereich auflisten**. Eine Bedingung vom Typ „Kartenausschnitt“ für den sichtbaren Bereich wird in das Suchfeld eingefügt, und die Ansicht wechselt zum Raster. Entfernen Sie die Bedingung, um zurückzukehren.

## Ort festlegen

Sie können Dateien ohne Standortdaten oder mit ungenauen Koordinaten einen Ort zuweisen.

- Wählen Sie Dateien aus, klicken Sie mit der rechten Maustaste auf die Karte und wählen Sie **Ort für N ausgewählte Elemente hier festlegen**.
- Alternativ ziehen Sie Dateien direkt auf die Karte zu **Ort hier festlegen** (z. B. aus dem Raster eines anderen Fensters).

::: figure docs-map-set-location
alt: 'Kontextmenü der Karte mit „Ort für 3 ausgewählte Elemente hier festlegen“'
:::

::: note
Manuell festgelegte Orte werden nur in der MediaDeck-Bibliothek gespeichert; Ihre Dateien werden nicht verändert. Auch beim Aktualisieren der Metadaten bleibt der manuelle Ort erhalten.
:::
