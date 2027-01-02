import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: '在數萬個相片與影片中，以標籤與條件快速找到目標。',
  heroLead:
    'MediaDeck 是適用於 Windows 的免費媒體管理應用程式。只要加入存放相片、影片、PDF 和封存檔的資料夾，不必移動或複製檔案，就能建立可搜尋、加上標籤並在地圖上檢視的媒體櫃。',
  heroMeta: 'Windows 10（1809）以上版本 · 免費 · 開放原始碼（GNU GPL v3.0）· 11 種語言',
  heroPreviewThemeLabel: '預覽佈景主題',
  heroThemeLight: '淺色',
  heroThemeDark: '深色',
  download: '下載',
  readDocs: '閱讀說明文件',
  heroShotAlt:
    'MediaDeck 主視窗。左側為資料夾清單，中央為相片縮圖網格，右側為選取檔案的詳細資料與標籤。',
  featuresTitle: '主要功能',
  featuresLead:
    '在載入途中就能瀏覽、搜尋與加上標籤，即使有數萬個項目也不必苦等。檔案會留在原本登錄的資料夾中，媒體櫃（資料庫與縮圖）也只儲存在您的電腦上。',
  showcases: {
    search: {
      title: '順著思緒直接搜尋',
      lead: '在搜尋欄中排列並自由組合標籤、資料夾、相簿與字詞。',
      points: [
        '同一列中的條件以 AND 組合；按下「+ OR」新增列即可使用 OR',
        '在條件上按滑鼠右鍵，或輸入以 - 開頭的字詞即可排除',
        '使用 prop. 比較解析度、評等、檔案大小、拍攝日期、播放時間等屬性',
        '將常用搜尋儲存為智慧相簿，每次開啟都會顯示最新結果',
        '將排序與篩選儲存為預設集，按一下即可切換',
      ],
      docsLabel: '搜尋的使用方式',
      shotAlts: [
        '搜尋欄中有兩列條件，分別為標籤 waterfalls 與字詞 japan，下方列出符合任一條件的相片。',
      ],
    },
    tags: {
      title: '不怕寫法差異的標籤',
      lead: '您可以為標籤設定讀音與別名。無論輸入「富士山」、「Fujisan」或「Mt. Fuji」，都能找到同一個標籤。',
      points: [
        '可用類別分類並建立階層（動物 > 貓）。搜尋上層標籤時，也會找到加上下層標籤的檔案',
        '一次為多個檔案加上標籤，輸入時會顯示建議',
        '加上評等與描述後即可搜尋，還能依評等排序',
      ],
      docsLabel: '標籤的使用方式',
      shotAlts: ['在標籤管理中編輯 Mt. Fuji 標籤的畫面，已設定上層標籤以及兩個附帶讀音的別名。'],
    },
    map: {
      title: '從拍攝地點回顧相片',
      lead: '自動讀取相片的位置資訊，並依拍攝地點在地圖上排列顯示。',
      points: [
        '相近的相片會聚合顯示，放大後逐漸分開',
        '按下「以清單檢視此範圍」，即可只列出目前地圖範圍中的相片',
        '沒有位置資訊的相片，可在地圖上按滑鼠右鍵設定位置。位置僅儲存在媒體櫃中，不會修改檔案本身',
      ],
      docsLabel: '地圖的使用方式',
      shotAlts: ['地圖上排列著標示數量的相片圖釘，右上角顯示「List items in this area」按鈕。'],
    },
    views: {
      title: '綜覽龐大的媒體櫃',
      lead: '依日期、資料夾、解析度、檔案大小、評等等項目分組，並從右側清單快速跳至目標群組。',
      points: [
        '隨時切換網格、清單、詳細資料與地圖四種檢視',
        '像瀏覽器一樣使用索引標籤與多個視窗，每個索引標籤都會記住各自的搜尋、排序與版面配置',
        '在詳細資料檢視中支援縮放，按 F11 可切換全螢幕，按 F5 可開始投影片放映',
      ],
      docsLabel: '畫面與基本操作',
      shotAlts: ['依評等分組的縮圖網格，右側顯示各評等項目的群組清單。'],
    },
    'web-viewer': {
      title: '用手機也能瀏覽媒體櫃',
      lead: '啟動 Web 檢視器並掃描 QR 碼，即可在手機或平板電腦的瀏覽器中開啟媒體櫃，不需安裝任何應用程式。',
      points: [
        '檢視相片與影片，還能逐頁閱讀封存檔和 PDF',
        'HEIC、RAW、MKV、WMV 等瀏覽器無法顯示的格式會即時轉換',
        '只有同一區域網路內的裝置才能連線，也支援啟用 PIN 與 HTTPS',
      ],
      docsLabel: 'Web 檢視器的使用方式',
      shotAlts: ['在手機瀏覽器中顯示的 MediaDeck Web 檢視器。'],
    },
    tidy: {
      title: '讓媒體櫃常保整齊',
      lead: '即使檔名不同也能找出內容相同的檔案，也不會漏掉在檔案總管中移動或刪除的變更。',
      points: [
        '使用尋找重複檔案將內容相同的檔案分組列出，直接將多餘檔案移至資源回收筒',
        '偵測在外部進行的移動、重新命名與刪除，並由您選擇要套用哪些變更',
        '在統計資料中查看無標籤或未評等的檔案數量，按一下即可列出',
      ],
      docsLabel: '工具的使用方式',
      shotAlts: [
        '重複檔案偵測視窗，以群組方式列出內容相同的檔案。',
        '在 MediaDeck 之外新增、移動或刪除的檔案清單。',
      ],
    },
  },
  featureTabs: {
    search: '搜尋',
    tags: '標籤',
    map: '地圖',
    views: '檢視',
  },
  moreTitle: '其他功能',
  moreLead: '讓日常整理一點一滴更輕鬆的實用功能。',
  more: [
    {
      title: '從縮圖位置開啟',
      body: '影片可從縮圖對應的畫面播放，PDF 與封存檔可從縮圖所在的頁面顯示，也能將位置傳遞給外部程式。',
    },
    {
      title: '影片操作',
      body: '支援播放速度、快轉／倒轉 10 秒、A-B 重複播放、音軌與字幕切換，以及儲存靜態影像。',
    },
    {
      title: '瀏覽封存檔',
      body: '不必解壓縮，就能使用 PageUp / PageDown 翻閱 ZIP、7z、RAR 內的圖片。',
    },
    {
      title: '檔案操作',
      body: '按 F2 重新命名、在已登錄的資料夾間移動，或移至資源回收筒。重新命名或在已登錄的資料夾間移動時，會保留評等與標籤。',
    },
    {
      title: '與其他應用程式協作',
      body: '拖曳至檔案總管等其他應用程式即可複製，也能複製圖片本身或檔案路徑。',
    },
    {
      title: '拖放登錄',
      body: '將檔案或資料夾拖放進來，即可將該資料夾加入媒體櫃並開始掃描。',
    },
    {
      title: '自訂縮圖',
      body: '影片可選任一畫面、PDF 可選任一頁作為縮圖，也支援批次重新產生。',
    },
    {
      title: '鍵盤快速鍵',
      body: '按 Ctrl+F 搜尋、Ctrl+T 新增索引標籤、Alt+← 返回上一次搜尋等。',
    },
    {
      title: '應用程式內更新',
      body: '無論是 Microsoft Store 版或可攜版，推出新版本時都能直接從應用程式內更新。',
    },
  ],
  appearanceTitle: '融入 Windows 的外觀設計',
  appearanceLead:
    '採用 Fluent 設計，淺色與深色佈景主題會跟隨 Windows 設定自動切換。提供 5 種輔色選擇，介面支援 11 種語言。',
  appearanceShotAlt: '以淺色佈景主題與深色佈景主題顯示的 MediaDeck 視窗。',
  mediaTitle: '支援的檔案',
  mediaLead: '將相片、影片、PDF 與封存檔集中在同一個媒體櫃中管理。',
  mediaHead: { kind: '類型', formats: '格式', note: '備註' },
  media: [
    {
      kind: '圖片',
      formats:
        'JPEG, PNG, GIF, BMP, TIFF, WebP, HEIF/HEIC, PSD, RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2), ICO, PCX, Netpbm 等',
      note: '自動讀取拍攝日期、相機、位置資訊等',
    },
    {
      kind: '影片',
      formats: 'MP4, MKV, AVI, MOV, WebM, WMV 等 FFmpeg 可讀取的格式',
      note: '可選擇任一畫面作為縮圖',
    },
    { kind: 'PDF', formats: 'PDF', note: '頁面預覽與縮圖' },
    {
      kind: '封存檔',
      formats: 'ZIP, 7z, RAR',
      note: '不必解壓縮，會將其中的圖片作為縮圖並支援翻頁瀏覽',
    },
  ],
  mediaNote:
    'WebP、PSD、相機 RAW（ARW、CR2、CR3、DNG、NEF、ORF、PEF、RAF、RW2）、7z 與 RAR 僅在全新安裝時預設納入掃描範圍。若您從較舊版本更新，或想讀取其他格式，請在設定的「目標副檔名」中手動新增。',
  specsTitle: '系統需求',
  specsLead: '安裝方式與詳細用法請參閱說明文件。',
  specs: [
    { label: '作業系統', value: 'Windows 10（1809）以上版本 / Windows 11（x64 · ARM64）' },
    { label: '取得方式', value: 'Microsoft Store 或可攜版（zip）' },
    {
      label: '顯示語言',
      value:
        '英文、日文、簡體中文、繁體中文、韓文、德文、西班牙文、法文、葡萄牙文（巴西）、俄文、義大利文',
    },
    { label: '授權條款', value: '免費 · 開放原始碼（GNU GPL v3.0）' },
  ],
  creditTemplate:
    '螢幕擷取畫面中的範例相片與影片來自 {commons}（CC BY、CC BY-SA、CC0 或公有領域）。作者與授權條款請參閱{credits}。',
  creditLink: '致謝清單',
}

export default home
