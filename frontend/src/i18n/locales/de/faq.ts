import type { FaqMessages } from '../../types'

const faq: FaqMessages = {
  title: 'Häufig gestellte Fragen',
  lead: 'Antworten auf häufige Fragen vor dem Einstieg und bei den ersten Schritten mit MediaDeck.',
  more: 'Wenn Ihre Frage hier nicht dabei ist, senden Sie sie über die Feedback-Seite oder über GitHub Issues.',
  downloadLink: 'Download',
  feedbackLink: 'Feedback',
  groups: [
    {
      title: 'Einstieg',
      items: [
        {
          id: 'free',
          q: 'Ist MediaDeck wirklich kostenlos? Gibt es Werbung?',
          a: [
            'Ja, MediaDeck ist kostenlos, ohne Werbung und ohne kostenpflichtige Tarife. Der Quellcode steht unter der GNU GPL v3.0.',
          ],
        },
        {
          id: 'store-or-zip',
          q: 'Was ist der Unterschied zwischen der Microsoft Store-Version und der portablen ZIP-Version?',
          a: [
            'Der Funktionsumfang ist identisch. Die Store-Version wird über den Store installiert, die portable Version benötigt keine Installation und wird einfach entpackt. Beide lassen sich direkt in der App aktualisieren. Im Zweifel empfehlen wir die Store-Version.',
          ],
        },
        {
          id: 'smartscreen',
          q: 'Die portable Version zeigt „Der Computer wurde durch Windows geschützt“',
          a: [
            'Da die portable Version nicht codesigniert ist, kann SmartScreen beim ersten Start eine Warnung anzeigen. Klicken Sie auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“. Wenn Sie dies vermeiden möchten, nutzen Sie die Microsoft Store-Version.',
          ],
        },
        {
          id: 'requirements',
          q: 'Wie lauten die Systemanforderungen?',
          a: ['Windows 10 Version 1809 oder höher oder Windows 11 (x64 oder ARM64).'],
        },
      ],
    },
    {
      title: 'Dateien und Bibliothek',
      items: [
        {
          id: 'files-stay',
          q: 'Werden meine Dateien verschoben, kopiert oder hochgeladen?',
          a: [
            'Nein. MediaDeck liest nur die Dateien in den Ordnern, die Sie hinzufügen. Die Bibliothek (Datenbank und Miniaturansichten) bleibt auf Ihrem PC und wird nicht nach außen gesendet.',
            'Dateien selbst werden nur geändert, wenn Sie sie innerhalb der App umbenennen, verschieben oder in den Papierkorb verschieben.',
          ],
        },
        {
          id: 'library-location',
          q: 'Wo wird die Bibliothek gespeichert?',
          a: [
            'Sie öffnen den Ordner über „Datenordner öffnen“ in den Einstellungen unter „Umgebung“ → „Daten“. Die portable Version verwendet standardmäßig %AppData%\\MediaDeck, die Microsoft Store-Version ihren eigenen Store-App-Datenordner. In der portablen Version können Sie beim Start mit --base einen anderen Ordner angeben, in dem Einstellungen, Datenbank und Miniaturansichten abgelegt werden (z. B. MediaDeck.exe --base C:\\MediaDeckData).',
          ],
        },
        {
          id: 'backup',
          q: 'Wie sichere ich die Bibliothek?',
          a: [
            'Wenn Sie nur die Datenbank (Tags, Bewertungen, Alben und mehr) sichern oder wiederherstellen möchten, nutzen Sie bei laufendem MediaDeck „Menu“ → „Wartung“.',
            'Für eine vollständige Sicherung inklusive Einstellungen und Miniaturansichten beenden Sie MediaDeck und kopieren den gesamten Bibliotheksordner. Vor Strukturänderungen durch ein Update und vor einer Wiederherstellung sichert die App die Datenbank außerdem automatisch.',
          ],
        },
        {
          id: 'delete',
          q: 'Was ist der Unterschied zwischen „Aus Bibliothek entfernen“ und „In den Papierkorb verschieben“?',
          a: [
            '„Aus Bibliothek entfernen“ (Taste Entf) entfernt die Datei nur aus der Bibliothek; die Datei selbst bleibt erhalten. „In den Papierkorb verschieben“ legt die Datei im Windows-Papierkorb ab. In beiden Fällen gehen die in MediaDeck gespeicherten Tags, Bewertungen und sonstigen Angaben verloren.',
          ],
        },
        {
          id: 'moved-outside',
          q: 'Was passiert, wenn ich Dateien im Explorer verschiebe oder umbenenne?',
          a: [
            'MediaDeck erkennt die Änderungen und zeigt einen Hinweis in der Titelleiste an. Im Überprüfungsfenster wählen Sie aus, welche Änderungen in die Bibliothek übernommen werden. Umbenennen oder Verschieben innerhalb der App wird sofort übernommen und behält Tags und Bewertungen bei.',
          ],
        },
      ],
    },
    {
      title: 'Ansicht und unterstützte Formate',
      items: [
        {
          id: 'archives',
          q: '7z- und RAR-Dateien werden nicht angezeigt',
          a: [
            '7z und RAR gehören nur bei Neuinstallationen standardmäßig zu den zu scannenden Dateierweiterungen. Wenn Sie eine ältere Version genutzt haben, fügen Sie .7z und .rar in den Einstellungen unter „Zu scannende Dateierweiterungen“ hinzu.',
          ],
        },
        {
          id: 'unreadable',
          q: 'Einige Archive haben keine Miniaturansicht',
          a: [
            'Archive, die nicht gelesen werden können, werden dennoch ohne Miniaturansicht zur Bibliothek hinzugefügt, und ein Hinweis macht darauf aufmerksam. Prüfen Sie, ob die Datei beschädigt ist. Nach dem Update auf eine Version mit verbesserter Unterstützung können Sie sie über „Miniaturansichten neu erstellen“ mit der Option „Dateien mit Lesefehlern erneut versuchen“ noch einmal verarbeiten.',
          ],
        },
        {
          id: 'language',
          q: 'Wie ändere ich die Anzeigesprache?',
          a: [
            'Wählen Sie die gewünschte Sprache in den Einstellungen unter „Anzeigesprache / Display language“ aus und starten Sie die App neu. Damit die Option in jeder Sprache auffindbar bleibt, ist der englische Name stets mit angegeben.',
          ],
        },
        {
          id: 'phone',
          q: 'Kann ich meine Bibliothek vom Smartphone aus ansehen?',
          a: [
            'Starten Sie den „Web-Viewer“ über das Menü und scannen Sie den QR-Code. Smartphones und Tablets im selben Netzwerk können die Bibliothek dann im Browser ansehen. Nutzen Sie die Funktion nur in einem vertrauenswürdigen Netzwerk, etwa zu Hause.',
          ],
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'report',
          q: 'Ich habe einen Fehler gefunden. Was soll ich tun?',
          a: [
            'Senden Sie ihn in der App über „Menu“ → „Hilfe“ → „Feedback senden“, da Sie dort App-Version und Betriebssystem direkt anhängen können und die Untersuchung so schneller gelingt. Startet die App nicht, nutzen Sie die Feedback-Seite auf dieser Website oder GitHub Issues.',
          ],
        },
      ],
    },
  ],
}

export default faq
