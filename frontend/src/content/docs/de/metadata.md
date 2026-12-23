---
title: Details, Bewertungen und Notizen
description: 'Informationen im Detailbereich, Bearbeiten von Bewertungen und Beschreibungen, Aufnahmedatum und Kamera sowie Umgang mit Lesefehlern.'
---

# Details, Bewertungen und Notizen

Der Detailbereich auf der rechten Seite zeigt Informationen zu den ausgewählten Dateien. Hier bearbeiten Sie Bewertungen, Beschreibungen und Tags.

## Angezeigte Informationen

::: figure docs-detail-pane
alt: 'Detailbereich mit Dateiinformationen, Bewertung, Beschreibung und Tags; rechts derselbe Bereich mit aufgeklappten Metadaten'
caption: 'Detailbereich (rechts: mit aufgeklappten Metadaten)'
items:
  - Bewertung
  - Datei
  - 'Eigenschaften (Aufnahmedatum, Kamera und mehr)'
  - Metadaten
  - Beschreibung
  - Tags
:::

| Eintrag              | Beschreibung                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Bewertung**        | Per Klick festlegen                                                                                           |
| **Datei**            | Dateiname und Speicherort                                                                                     |
| **Verwendungsanzahl** | Wie oft die Datei aus MediaDeck geöffnet wurde                                                               |
| **Eigenschaften**    | Erstelldatum, Änderungsdatum, letzter Zugriff, hinzugefügt am, Aufnahmedatum, Kamera, Objektiv, Dateigröße und Auflösung |
| **Metadaten**        | Aufklappen, um EXIF-Daten, Format, Codecs und Dauer von Videos, Seitenanzahl von PDFs und mehr zu sehen       |
| **Beschreibung**     | Freie Notiz. Durchsuchbar mit `prop.Description`                                                              |
| **Tags**             | Siehe [Tags](/docs/tags)                                                                                      |

Änderungen werden sofort gespeichert. Wenn Sie mehrere Dateien auswählen, können Sie Bewertung und Tags gemeinsam ändern (die Beschreibung lässt sich nur bei einer einzelnen ausgewählten Datei bearbeiten). Abweichende Angaben werden als Summe, Bereich oder Anzahl je Wert angezeigt.

## Aufnahmedatum und Kamera

- Das Aufnahmedatum wird bei Bildern aus EXIF und bei Videos aus dem in der Datei gespeicherten Erstellungsdatum gelesen.
- Ist kein Wert vorhanden, bleibt das Feld leer (es wird nicht durch Dateisystemdaten ersetzt).
- Nach Aufnahmedatum, Kamera und Objektiv können Sie sortieren, gruppieren und suchen (z. B. `prop.TakenTime` oder `prop.CameraModel`).

## Metadaten erneut einlesen

Wählen Sie nach dem Bearbeiten einer Datei im Kontextmenü **Nur Metadaten aktualisieren**, um die Angaben neu einzulesen. Ein manuell auf der Karte festgelegter Ort bleibt dabei erhalten.

## Lesefehler

Beschädigte Dateien und nicht lesbare Archive werden dennoch ohne Miniaturansicht hinzugefügt, und ein Hinweis informiert Sie darüber. Im Detailbereich erscheinen **Lesefehler** und die folgenden Schaltflächen:

- **Erneut analysieren**: Liest die Datei noch einmal ein, etwa nach einem Update auf eine Version mit verbesserter Unterstützung.
- **Ordner öffnen**: Zeigt die Datei im Explorer an.

Dateien mit Lesefehlern finden Sie über `prop.HealthStatus`.
