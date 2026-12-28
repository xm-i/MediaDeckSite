---
title: Web-Viewer
description: 'Bibliothek im Browser von Smartphone oder Tablet ansehen: Verbindung herstellen, PIN und HTTPS.'
---

# Web-Viewer

Mit dem Web-Viewer können Sie die Bibliothek Ihres PCs im Browser eines Smartphones oder Tablets im selben Netzwerk ansehen. Auf dem Gerät muss keine App installiert werden.

::: note
Nur Geräte im selben lokalen Netzwerk können eine Verbindung herstellen. Verwenden Sie die Funktion ausschließlich in einem vertrauenswürdigen Netzwerk, z. B. zu Hause, und niemals in öffentlichen WLANs.
:::

## Verbindung herstellen

1. Öffnen Sie **Menu** &gt; **Web-Viewer**.
2. Klicken Sie auf **Starten**. Beim ersten Mal fragt die Windows-Firewall möglicherweise nach einer Erlaubnis.
3. Scannen Sie den **QR-Code** mit der Kamera Ihres Smartphones oder geben Sie die **URL** in einem Browser ein.

- Der Server läuft weiter, auch wenn Sie das Fenster schließen. Klicken Sie auf **Beenden**, um ihn zu stoppen.
- Aktivieren Sie **Beim Start von MediaDeck starten**, damit der Server automatisch startet.
- Ist dieser PC mit mehreren Netzwerken verbunden, wählen Sie unter **Adresse im QR-Code** die Adresse im selben Netzwerk wie Ihr Smartphone.

::: figure docs-web-viewer-window
alt: Web-Viewer-Fenster mit Serverstatus und QR-Code zum Verbinden
items:
  - Starten / Beenden
  - Verbindungseinstellungen
  - QR-Code und URL
:::

## Funktionen im Browser

- Suche nach Stichwörtern mit Vorschlägen für Tags und Ordner
- Mit **Durchsuchen** nach Ordner, Tag oder Album filtern, außerdem nach Bewertung und den in der App gespeicherten Filtern
- Filtern nach Medientyp (Alle, Bilder, Videos, PDF, Archive)
- Sortieren (standardmäßig nach „Hinzugefügt am“; auch die in der App gespeicherten Sortierungen sind auswählbar und umkehrbar)
- Fotos und Videos ansehen: Wischen wechselt zum vorherigen/nächsten Element, Auf- und Zuziehen oder Doppeltippen vergrößert. Über ⓘ sehen Sie Aufnahmedatum, Tags, Bewertung usw., über ⋯ erreichen Sie **Diashow** und den Download
- Videos werden an derselben Stelle wie in der App fortgesetzt. Auch die Wiedergabegeschwindigkeit und Sprünge um 10 Sekunden sind möglich
- Formate, die Browser nicht anzeigen können (z. B. HEIC, RAW, MKV und WMV), werden direkt umgewandelt. Lässt sich ein Video dennoch nicht abspielen, nutzen Sie **URL für externen Player kopieren** und öffnen es z. B. in VLC.

::: figure docs-web-viewer-phone
alt: Web-Viewer im Browser eines Smartphones
caption: Ansicht des Web-Viewers im Smartphone-Browser
:::

## Archive und PDFs lesen

- Öffnen Sie eine Datei und tippen Sie auf **Lesen**, um sie ohne Download Seite für Seite zu lesen
- Zum Blättern wischen oder auf den linken bzw. rechten Bildschirmrand tippen. Tippen in die Mitte blendet die Leiste ein oder aus, mit der Sie zu einer anderen Seite springen
- Der Pfeil oben rechts wechselt die Leserichtung (von links nach rechts oder von rechts nach links). Der Browser merkt sich die Auswahl
- Beim nächsten Öffnen beginnt die Datei auf der zuletzt gelesenen Seite. Dateien, die sich hier nicht öffnen lassen (z. B. mit Kennwortschutz), laden Sie bitte herunter

## Verbindungseinstellungen

| Einstellung         | Beschreibung                                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PIN erforderlich** | Wenn aktiviert, können nur Geräte die Bibliothek ansehen, die den QR-Code scannen oder nach Eingabe der URL die 6-stellige PIN eingeben. Der QR-Code meldet direkt an; zeigen Sie ihn niemandem |
| **HTTPS verwenden** | Verschlüsselt die Verbindung. Ein Zertifikat ist erforderlich (siehe unten)                                                                                                           |
| **Portnummer**      | Ändern, wenn eine andere App den Port verwendet (80, 443, 1024–65535)                                                                                                                 |
| **Domänenname**     | Wenn Sie diesem PC per eigenem DNS-Server oder hosts-Datei einen Namen geben, wird dieser für URL und QR-Code genutzt                                                                 |
| **PC während der Anzeige wach halten** | Verhindert, dass der PC automatisch in den Energiesparmodus wechselt, während z. B. auf dem Smartphone Inhalte angesehen werden. Standardmäßig aktiviert |

Ist **PIN erforderlich** aktiviert, meldet ein Klick auf **Neu generieren** unter **QR-Code und PIN neu generieren** alle Geräte ab. QR-Code und PIN ändern sich auch bei jedem Neustart von MediaDeck, bereits angemeldete Geräte bleiben jedoch bis 30 Tage nach dem letzten Zugriff angemeldet.

Unter **Zuletzt verwendete Geräte** stehen die angemeldeten Geräte und die Geräte, die seit dem Start von MediaDeck eine Verbindung hergestellt haben. Ist **PIN erforderlich** aktiviert, melden Sie mit **Trennen** ein einzelnes Gerät ab.

## HTTPS-Zertifikat

- **Mit MediaDeck erstellen**: Erstellt ein selbstsigniertes Zertifikat für den Namen dieses PCs, den Domänennamen und die IP-Adressen. Browser zeigen eine Warnung an, sofern Sie dem Zertifikat auf dem Gerät nicht vertrauen.
- **Aus Datei importieren**: Importiert ein PFX- (.pfx / .p12) oder PEM-Zertifikat (.pem / .crt / .cer) samt privatem Schlüssel. Ein für Ihren Domänennamen ausgestelltes Zertifikat vermeidet die Warnung.

Das Zertifikat und sein privater Schlüssel werden im Windows-Zertifikatspeicher des aktuellen Benutzers gespeichert.
