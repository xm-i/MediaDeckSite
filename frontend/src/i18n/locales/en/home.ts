import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: 'Find any photo or video in a library of tens of thousands.',
  heroLead:
    'MediaDeck is a free media manager for Windows. Add the folders where your photos, videos, PDFs, and archives already live, and they become a library you can search, tag, and see on a map, without moving or copying anything.',
  heroMeta: 'Windows 10 (1809) or later · Free · Open source (GNU GPL v3.0) · 11 languages',
  heroPreviewThemeLabel: 'Preview theme',
  heroThemeLight: 'Light',
  heroThemeDark: 'Dark',
  download: 'Download',
  readDocs: 'Read the docs',
  heroShotAlt:
    'MediaDeck main window: the folder list on the left, photo thumbnails in the middle, and details and tags of the selected file on the right.',
  featuresTitle: 'Features',
  featuresLead:
    'You can browse, search, and tag while files are still loading, so even a library of tens of thousands never keeps you waiting. Files stay in your folders, and the library (database and thumbnails) stays on your PC.',
  showcases: {
    search: {
      title: 'Search the way you think',
      lead: 'Line up tags, folders, albums, and words in the search bar and combine them.',
      points: [
        'Conditions in a row are combined with AND; add rows with "+ OR" for OR',
        'Exclude with a right-click on a token or by typing -word',
        'Compare resolution, rating, file size, date taken, duration, and more with prop.',
        'Save a search as a smart album that shows the latest results every time',
        'Save sort orders and filters as presets and switch with one click',
      ],
      docsLabel: 'How search works',
      shotAlts: [
        'Two rows in the search bar, the tag waterfalls and the word japan, with the photos that match either one listed below.',
      ],
    },
    tags: {
      title: 'Tags that handle spelling variations',
      lead: 'Give a tag a reading and aliases, and "Mt. Fuji", "Fujisan", and "富士山" all find it.',
      points: [
        'Sort tags into categories and nest them (Animal > Cat). Searching the parent also finds its children',
        'Tag many files at once, with suggestions as you type',
        'Add ratings and descriptions to search by, and sort by rating',
      ],
      docsLabel: 'How tags work',
      shotAlts: [
        'The tag Mt. Fuji being edited in the Tag Manager, with a parent tag and two aliases with readings.',
      ],
    },
    map: {
      title: 'See where your photos were taken',
      lead: 'Locations are read from your photos and shown on a map.',
      points: [
        'Nearby photos are grouped and split apart as you zoom in',
        '"List items in this area" lists only the photos in the visible area',
        'Set a location for photos without one by right-clicking the map. It is stored in the library only; your files are not changed',
      ],
      docsLabel: 'How the map works',
      shotAlts: [
        'Photo pins on the map with the number of photos at each place, and the List items in this area button at the top right.',
      ],
    },
    views: {
      title: 'Get an overview of a large library',
      lead: 'Group by date, folder, resolution, size, rating, and more, and jump to any group from the list on the right.',
      points: [
        'Switch between grid, list, detail, and map views at any time',
        'Tabs and multiple windows, like a browser. Each tab remembers its search, sort, and layout',
        'Zoom in the detail view, F11 for full screen, F5 for a slideshow',
      ],
      docsLabel: 'The main window',
      shotAlts: ['Thumbnails grouped by rating, with the group list on the right.'],
    },
    'web-viewer': {
      title: 'Browse from your phone',
      lead: 'Start the Web viewer and scan the QR code to open your library in the browser of a phone or tablet. Nothing to install.',
      points: [
        'View photos and videos, and read archives and PDFs page by page',
        'Formats browsers cannot show, such as HEIC, RAW, MKV, and WMV, are converted on the fly',
        'Only devices on the same local network can connect. PIN and HTTPS are available',
      ],
      docsLabel: 'How the Web viewer works',
      shotAlts: ['The MediaDeck Web viewer in a phone browser.'],
    },
    tidy: {
      title: 'Keep the library tidy',
      lead: 'Find identical files even when their names differ, and catch files moved or deleted in File Explorer.',
      points: [
        'The Duplicate File Finder groups identical files so you can move extras to the Recycle Bin',
        'Moves, renames, and deletions made outside are detected, and you choose which to apply',
        'Statistics counts untagged and unrated files; select one to list them',
      ],
      docsLabel: 'How the tools work',
      shotAlts: [
        'The Duplicate File Finder showing groups of identical files.',
        'A list of files added, moved, or deleted outside MediaDeck.',
      ],
    },
  },
  featureTabs: {
    search: 'Search',
    tags: 'Tags',
    map: 'Map',
    views: 'Views',
  },
  moreTitle: 'More features',
  moreLead: 'Small things that make everyday organizing easier.',
  more: [
    {
      title: 'Start at the thumbnail',
      body: 'Play a video from the moment in its thumbnail, or open a PDF or archive at that page. External programs can get the position too.',
    },
    {
      title: 'Video controls',
      body: 'Playback speed, 10-second skips, A-B repeat, audio and subtitle tracks, and still images.',
    },
    {
      title: 'Read archives',
      body: 'Turn the pages of images inside ZIP, 7z, and RAR files with PageUp / PageDown, without extracting them.',
    },
    {
      title: 'File operations',
      body: 'Rename with F2, move within your library folders, or move to the Recycle Bin. Ratings and tags are kept when you rename files or move them within the library.',
    },
    {
      title: 'To other apps',
      body: 'Drag files to File Explorer and other apps to copy them, or copy the image itself or its path.',
    },
    {
      title: 'Drop to add',
      body: 'Drop files or folders to add their folder to the library and scan it.',
    },
    {
      title: 'Choose thumbnails',
      body: 'Use any frame of a video or any page of a PDF as its thumbnail, or regenerate them in bulk.',
    },
    {
      title: 'Keyboard shortcuts',
      body: 'Ctrl+F to search, Ctrl+T for a new tab, Alt+← to go back to the previous search, and more.',
    },
    {
      title: 'Updates in the app',
      body: 'Both the Microsoft Store and portable versions update themselves when a new version is out.',
    },
  ],
  appearanceTitle: 'Looks at home on Windows',
  appearanceLead:
    'Fluent design with light and dark themes that follow your Windows setting, five accent colors to choose from, and a user interface in 11 languages.',
  appearanceShotAlt: 'MediaDeck windows in the light and dark themes.',
  mediaTitle: 'Supported files',
  mediaLead: 'Photos, videos, PDFs, and archives in one library.',
  mediaHead: { kind: 'Type', formats: 'Formats', note: 'Notes' },
  media: [
    {
      kind: 'Images',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm, and more',
      note: 'Date taken, camera, location, and more are read automatically',
    },
    {
      kind: 'Videos',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV, and other formats FFmpeg can read',
      note: 'Pick any frame as the thumbnail',
    },
    { kind: 'PDF', formats: 'PDF', note: 'Page previews and thumbnails' },
    {
      kind: 'Archives',
      formats: 'ZIP, 7z, RAR',
      note: 'An image inside becomes the thumbnail, and you can turn the pages without extracting',
    },
  ],
  mediaNote:
    'WebP, PSD, camera RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), 7z, and RAR are included by default for new installs. If you updated from an earlier version, or want to scan other formats, add their extensions under "File extensions to scan" in Settings.',
  specsTitle: 'System requirements',
  specsLead: 'Installation and usage are covered in the documentation.',
  specs: [
    { label: 'OS', value: 'Windows 10 (1809) or later / Windows 11 (x64, ARM64)' },
    { label: 'Get it from', value: 'Microsoft Store or the portable zip' },
    {
      label: 'Languages',
      value:
        'English, Japanese, Simplified Chinese, Traditional Chinese, Korean, German, Spanish, French, Brazilian Portuguese, Russian, and Italian',
    },
    { label: 'License', value: 'Free and open source (GNU GPL v3.0)' },
  ],
  creditTemplate:
    'Sample photos and videos in the screenshots are from {commons} under CC BY, CC BY-SA, CC0, or public domain. Authors and licenses are listed in the {credits}.',
  creditLink: 'credits',
}

export default home
