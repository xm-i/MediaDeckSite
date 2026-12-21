import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: '下載',
  lead: 'MediaDeck 可免費使用，提供 Microsoft Store 版與可攜版（zip），兩者功能完全相同。',
  latest: (version, date) => `最新版本 ${version}（${date} 發行）`,
  changelog: '更新記錄',
  storeTitle: 'Microsoft Store 版',
  storeRecommended: '推薦',
  storeButton: '從 Microsoft Store 取得',
  storePoints: [
    '直接從 Store 安裝即可開始使用',
    '可透過 Store 或應用程式內的更新通知進行更新',
    '若要解除安裝，請前往 Windows「設定」→「應用程式」',
  ],
  portableTitle: '可攜版（zip）',
  portableX64: '下載 x64 版',
  portableArm64: '下載 ARM64 版',
  archHint: '大多數電腦請下載 x64 版；搭載 Snapdragon 等 ARM 處理器的電腦，請選擇 ARM64 版。',
  portablePoints: [
    '免安裝，只要解壓縮 zip 並執行 MediaDeck.exe 即可使用',
    '推出新版本時會在應用程式內通知，並可直接更新',
    '啟動時加上 --base 選項，即可指定媒體櫃（設定、資料庫、縮圖）的儲存位置',
  ],
  smartScreenTitle: '如果出現「Windows 已保護您的電腦」畫面',
  smartScreenBody:
    '由於可攜版未經過程式碼簽署，首次啟動時可能會顯示 Microsoft Defender SmartScreen 警告。',
  smartScreenSteps: ['按一下 [其他資訊]', '按一下 [仍要執行]'],
  requirementsTitle: '系統需求',
  requirements: [
    { label: '作業系統', value: 'Windows 10 版本 1809 以上 / Windows 11' },
    { label: '處理器', value: 'x64 或 ARM64' },
    { label: '顯示語言', value: '11 種語言（可於應用程式內切換，或跟隨作業系統）' },
    { label: '費用', value: '免費（依據 GNU GPL v3.0 開放原始碼）' },
  ],
  sourceTitle: '原始碼',
  sourceBody: '原始碼已公開於 GitHub，各版本的原始碼可從發行標籤取得。',
  sourceLink: 'GitHub 存放庫',
  olderLink: '舊版本發行',
}

export default download
