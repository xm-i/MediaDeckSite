---
title: Web viewer
description: 'Browsing your library from a phone or tablet browser: connecting, PIN, and HTTPS.'
---

# Web viewer

The Web viewer lets you browse your PC's library from the browser of a phone or tablet on the same network. Nothing needs to be installed on the device.

::: note
Only devices on the same local network can connect. Use it only on a network you trust, such as your home network, and never on public Wi-Fi.
:::

## Connecting

1. Open **Menu** &gt; **Web viewer**.
2. Select **Start**. The first time, Windows Firewall may ask for permission.
3. Scan the **QR code** with your phone's camera, or enter the **URL** in a browser.

- The server keeps running after you close the window. Select **Stop** to stop it.
- Turn on **Start when MediaDeck starts** to start it automatically.
- If your PC is on more than one network, choose the address on the same network as your phone in **QR code address**.

::: figure docs-web-viewer-window
alt: The Web viewer window with the server status and the QR code for connecting
items:
  - Start / Stop
  - Connection settings
  - QR code and URL
:::

## What you can do in the browser

- Search by keyword, with tag and folder suggestions
- Use **Browse** to filter by folder, tag, or album, and also by rating or the filters saved in the app
- Filter by media type (all, images, videos, PDF, archives)
- Sort (by date added by default, or with the sort orders saved in the app; can also be reversed)
- View photos and videos. Swipe to go to the previous or next one, and pinch or double-tap to zoom. Select ⓘ for the date taken, tags, rating, and more, or ⋯ for **Slideshow** and download
- Videos resume from the same position as in the app. You can also change the playback speed and skip 10 seconds
- Formats that browsers cannot show, such as HEIC, RAW, MKV, and WMV, are converted on the fly. For a video that still won't play, use **Copy URL for external player** and open it in an app such as VLC.

::: figure docs-web-viewer-phone
alt: The Web viewer in a phone browser
caption: The Web viewer in a phone browser
:::

## Reading archives and PDFs

- Open a file and select **Read** to read it page by page without downloading it
- Swipe, or tap the left or right edge of the screen, to turn the page. Tap the center to show or hide the bar for jumping to another page
- Use the arrow in the upper right to switch the reading direction (left to right or right to left). The browser remembers your choice
- The next time you open the file, it starts from the page you were reading. Download files that cannot be opened here, such as password-protected ones

## Connection settings

| Setting           | Description                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Require a PIN** | Only devices that scan the QR code, or open the URL and enter the 6-digit PIN, can browse. Scanning the QR code signs the device in, so don't show it to others |
| **Use HTTPS**     | Encrypts the connection. A certificate is required (see below)                                                                                                  |
| **Port number**   | Change it if another app uses the port (80, 443, 1024–65535)                                                                                                    |
| **Domain name**   | If you named this PC with your own DNS server or hosts file, enter the name to use it in the URL and QR code                                                    |
| **Keep the PC awake while viewing** | Prevents the PC from going to sleep automatically while someone is browsing from a phone or other device. On by default |

When **Require a PIN** is on, selecting **Reissue** under **Reissue the QR code and PIN** signs out every device. The QR code and PIN also change when you restart MediaDeck, but devices that are already signed in can keep browsing for 30 days after their last access.

**Recent devices** lists the devices that are signed in and those that have connected since MediaDeck started. When **Require a PIN** is on, select **Disconnect** to sign out a single device.

## HTTPS certificate

- **Create with MediaDeck**: creates a self-signed certificate for this PC's name, domain name, and IP addresses. Browsers show a warning unless you trust it on the device.
- **Import from a file**: imports a PFX (.pfx / .p12) or PEM (.pem / .crt / .cer) certificate with its private key. A certificate issued for your domain name avoids the warning.

The certificate and its private key are saved in the current user's Windows certificate store.
