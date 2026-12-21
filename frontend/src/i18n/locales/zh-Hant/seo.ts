import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | 適用於 Windows 的媒體管理應用程式',
      description:
        'MediaDeck 是適用於 Windows 的免費開放原始碼媒體管理應用程式。將相片、影片、PDF 與封存檔集中在同一個媒體櫃中，透過標籤與條件搜尋從數萬個檔案中快速找到目標。',
    },
    '/download': {
      title: '下載',
      description:
        '透過 Microsoft Store 或可攜版（zip）下載 MediaDeck。支援 Windows 10（1809）以上版本 / Windows 11、x64 與 ARM64，免費使用。',
    },
    '/faq': {
      title: '常見問題',
      description:
        '關於 MediaDeck 的常見問題: 費用、Store 版與可攜版的差別、媒體櫃儲存位置與備份、支援格式等。',
    },
    '/changelog': {
      title: '更新記錄',
      description: 'MediaDeck 各版本的新增功能與變更內容。',
    },
    '/feedback': {
      title: '意見反應',
      description: '向 MediaDeck 開發者傳送錯誤回報、功能需求與導入前的問題。',
    },
  },
  notFound: {
    title: '找不到頁面',
    description:
      'MediaDeck 是適用於 Windows 的免費開放原始碼媒體管理應用程式。將相片、影片、PDF 與封存檔集中在同一個媒體櫃中，透過標籤與條件搜尋從數萬個檔案中快速找到目標。',
  },
  docsTitleSuffix: '說明文件',
}

export default seo
