import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: 'Download',
  lead: 'MediaDeck is free. It comes as a Microsoft Store app and as a portable zip, with the same features.',
  latest: (version, date) => `Latest version ${version} (released ${date})`,
  changelog: 'Changelog',
  storeTitle: 'Microsoft Store',
  storeRecommended: 'Recommended',
  storeButton: 'Get it from Microsoft Store',
  storePoints: [
    'Install it from the Store and start using it',
    'Update through the Store or from the update notice in the app',
    'Uninstall from Windows Settings > Apps',
  ],
  portableTitle: 'Portable (zip)',
  portableX64: 'Download for x64',
  portableArm64: 'Download for ARM64',
  archHint:
    'Most PCs need the x64 version. Choose ARM64 for PCs with an ARM processor, such as Snapdragon.',
  portablePoints: [
    'No installation needed. Extract the zip and run MediaDeck.exe',
    'When a new version is out, the app tells you and updates itself',
    'Start it with the --base option to choose where the library (settings, database, thumbnails) is kept',
  ],
  smartScreenTitle: 'If you see "Windows protected your PC"',
  smartScreenBody:
    'The portable version is not code-signed, so Microsoft Defender SmartScreen may warn you the first time you run it.',
  smartScreenSteps: ['Click "More info"', 'Click "Run anyway"'],
  requirementsTitle: 'System requirements',
  requirements: [
    { label: 'OS', value: 'Windows 10 version 1809 or later / Windows 11' },
    { label: 'CPU', value: 'x64 or ARM64' },
    { label: 'Languages', value: '11 languages (switch in the app, or follow the OS)' },
    { label: 'Price', value: 'Free (open source under the GNU GPL v3.0)' },
  ],
  sourceTitle: 'Source code',
  sourceBody:
    'The source code is on GitHub. The source of each version is available from its release tag.',
  sourceLink: 'GitHub repository',
  olderLink: 'Older releases',
}

export default download
