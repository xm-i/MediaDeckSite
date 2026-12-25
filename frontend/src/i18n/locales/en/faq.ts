import type { FaqMessages } from '../../types'

const faq: FaqMessages = {
  title: 'Frequently asked questions',
  lead: 'Answers to common questions before and after you start using MediaDeck.',
  more: "If your question isn't here, send it through the Feedback page or GitHub Issues.",
  downloadLink: 'Download',
  feedbackLink: 'Feedback',
  groups: [
    {
      title: 'Getting MediaDeck',
      items: [
        {
          id: 'free',
          q: 'Is it really free? Are there ads?',
          a: [
            'Yes, it is free, with no ads or paid plans. The source code is published under the GNU GPL v3.0.',
          ],
        },
        {
          id: 'store-or-zip',
          q: 'What is the difference between the Microsoft Store version and the portable zip?',
          a: [
            'They have the same features. The Store version installs from the Store; the portable version needs no installation, you just extract the zip. Both update from inside the app. If unsure, choose the Store version.',
          ],
        },
        {
          id: 'smartscreen',
          q: 'The portable version shows "Windows protected your PC"',
          a: [
            'The portable version is not code-signed, so SmartScreen may warn you the first time. Click "More info" and then "Run anyway". If you prefer to avoid this, use the Microsoft Store version.',
          ],
        },
        {
          id: 'requirements',
          q: 'What are the system requirements?',
          a: ['Windows 10 version 1809 or later, or Windows 11 (x64 or ARM64).'],
        },
      ],
    },
    {
      title: 'Files and the library',
      items: [
        {
          id: 'files-stay',
          q: 'Are my files moved, copied, or uploaded?',
          a: [
            'No. MediaDeck only reads the files in the folders you register. The library (database and thumbnails) stays on your PC and is never sent anywhere.',
            'Files themselves change only when you rename, move, or send them to the Recycle Bin from inside the app.',
          ],
        },
        {
          id: 'library-location',
          q: 'Where is the library stored?',
          a: [
            'You can open it with "Open data folder" in Settings under Environment > Data. The portable version stores it in %AppData%\\MediaDeck by default, and the Microsoft Store version uses its Store app data folder. With the portable version, start MediaDeck with the --base option to keep the settings, database, and thumbnails under a folder of your choice (for example: MediaDeck.exe --base C:\\MediaDeckData).',
          ],
        },
        {
          id: 'backup',
          q: 'How do I back up the library?',
          a: [
            'To back up or restore only the database (tags, ratings, albums, and more), use Menu → Maintenance while MediaDeck is running.',
            'To back up everything including settings and thumbnails, close MediaDeck and copy the whole library folder. The app also backs up the database automatically before an update changes its format and before restoring a backup.',
          ],
        },
        {
          id: 'delete',
          q: 'What is the difference between "Remove from library" and "Move to Recycle Bin"?',
          a: [
            '"Remove from library" (the Delete key) only removes the file from the library and keeps the file itself. "Move to Recycle Bin" sends the file to the Windows Recycle Bin. Either way, the tags, rating, and other information in MediaDeck are lost.',
          ],
        },
        {
          id: 'moved-outside',
          q: 'What happens if I move or rename files in File Explorer?',
          a: [
            'MediaDeck detects the change and shows a notice in the title bar. In the review window you choose which changes to apply to the library. Renaming or moving files inside the app is applied immediately and keeps their tags and ratings.',
          ],
        },
      ],
    },
    {
      title: 'Viewing and supported files',
      items: [
        {
          id: 'archives',
          q: "7z and RAR files don't show up",
          a: [
            '7z and RAR are in the target extensions only for new installations. If you have used an earlier version, add .7z and .rar to "File extensions to scan" in Settings.',
          ],
        },
        {
          id: 'unreadable',
          q: 'Some archives have no thumbnail',
          a: [
            'Archives that cannot be read are still added to the library without a thumbnail, and a notice tells you about them. Check that the files are not damaged. After updating to a version with better support, run "Regenerate thumbnails" with "Retry files with read errors" turned on.',
          ],
        },
        {
          id: 'language',
          q: 'How do I change the display language?',
          a: [
            'Choose it under "Display language" in Settings and restart the app. In every language the setting is also labeled in English, so you can find it even if you cannot read the current language.',
          ],
        },
        {
          id: 'phone',
          q: 'Can I view my library from a phone?',
          a: [
            'Start the Web viewer from the menu and scan the QR code. Phones and tablets on the same network can then browse the library in a web browser. Use it only on a network you trust, such as your home network.',
          ],
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'report',
          q: 'I found a bug. What should I do?',
          a: [
            'Send it from Menu → Help → Send feedback in the app: it can attach the app version and OS, which speeds up the investigation. If the app does not start, use the Feedback page on this website or GitHub Issues.',
          ],
        },
      ],
    },
  ],
}

export default faq
