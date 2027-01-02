import type { HomeMessages } from '../../types'

const home: HomeMessages = {
  heroTitle: '用标签和条件，在数万个照片与视频中瞬间定位。',
  heroLead:
    'MediaDeck 是一款适用于 Windows 的免费媒体管理应用。只需添加存放照片、视频、PDF 和压缩文件的文件夹，无需移动或复制文件，即可建立可搜索、可打标签并支持地图浏览的媒体库。',
  heroMeta: 'Windows 10（1809）及更高版本 · 免费 · 开源（GNU GPL v3.0）· 11 种语言',
  heroPreviewThemeLabel: '预览主题',
  heroThemeLight: '浅色',
  heroThemeDark: '深色',
  download: '下载',
  readDocs: '阅读文档',
  heroShotAlt:
    'MediaDeck 主窗口。左侧为文件夹列表，中央为照片缩略图，右侧为所选文件的详细信息与标签。',
  featuresTitle: '主要功能',
  featuresLead:
    '在加载过程中即可浏览、搜索和添加标签，即使是数万个文件的媒体库也无需等待。文件始终留在原来的文件夹中，媒体库（数据库和缩略图）也保存在您的电脑本地。',
  showcases: {
    search: {
      title: '想到什么就搜什么',
      lead: '在搜索栏中将标签、文件夹、相册和关键词排列组合。',
      points: [
        '同一行内的条件以 AND 组合；使用“+ OR”添加新行即可进行 OR 组合',
        '右键单击条件标记，或输入 -关键词 即可排除',
        '以 prop. 开头可比较分辨率、评分、文件大小、拍摄时间、时长等属性',
        '将常用搜索保存为智能相册，每次打开时都会显示最新结果',
        '将排序和筛选器保存为预设，一键即可切换',
      ],
      docsLabel: '搜索的用法',
      shotAlts: [
        '搜索栏中有两行条件，分别是标签 waterfalls 和关键词 japan，下方列出符合其中任一条件的照片。',
      ],
    },
    tags: {
      title: '轻松应对不同写法的标签',
      lead: '可以为标签设置读音和别名，输入“富士山”“Fujisan”“Mt. Fuji”中的任意一个都能找到同一个标签。',
      points: [
        '用类别分类并支持父子层级（动物 > 猫）。搜索父标签时也会找到带有子标签的文件',
        '可同时为多个文件添加标签，输入时会实时显示建议',
        '为文件添加评分和说明以便搜索，还可按评分排序',
      ],
      docsLabel: '标签的用法',
      shotAlts: ['在标签管理窗口中编辑标签 Mt. Fuji 的画面，已设置父标签和两个带读音的别名。'],
    },
    map: {
      title: '按拍摄地点回顾照片',
      lead: '自动读取照片中的位置信息，并在地图上按拍摄地点排列显示。',
      points: [
        '相近的照片会聚合显示，放大地图后逐渐分开',
        '使用“列出此范围内的项目”，仅在列表中显示当前地图范围内的照片',
        '对于没有位置信息的照片，可在地图上右键单击设置位置。位置仅保存在媒体库中，不会修改原文件',
      ],
      docsLabel: '地图的用法',
      shotAlts: [
        '地图上排列着按位置聚合的照片图钉并标有数量，右上角显示“List items in this area”按钮。',
      ],
    },
    views: {
      title: '轻松纵览大型媒体库',
      lead: '可按日期、文件夹、分辨率、大小、评分等分组，并从右侧列表直接跳转到目标组。',
      points: [
        '可随时在网格、列表、详细信息和地图 4 种视图间切换',
        '像浏览器一样使用选项卡和多个窗口。每个选项卡都会记住各自的搜索、排序和布局',
        '在详细信息视图中支持缩放，按 F11 全屏预览，按 F5 开始幻灯片放映',
      ],
      docsLabel: '界面与基本操作',
      shotAlts: ['按评分分组的缩略图网格，右侧显示各评分分组的项目数量列表。'],
    },
    'web-viewer': {
      title: '通过手机也能浏览',
      lead: '启动 Web 查看器并扫描二维码，即可在智能手机或平板电脑的浏览器中浏览媒体库，无需安装应用。',
      points: [
        '浏览照片和视频，还能逐页阅读压缩文件和 PDF',
        'HEIC、RAW、MKV、WMV 等浏览器无法直接显示的格式会即时转换',
        '仅限同一局域网内的设备连接，同时支持 PIN 和 HTTPS',
      ],
      docsLabel: 'Web 查看器的用法',
      shotAlts: ['在智能手机浏览器中显示的 MediaDeck Web 查看器。'],
    },
    tidy: {
      title: '让媒体库保持井井有条',
      lead: '即使文件名不同也能找出内容相同的文件，同时不错过在资源管理器中的移动或删除操作。',
      points: [
        '通过“重复文件检测”分组显示内容相同的文件，可直接移到回收站',
        '检测在外部进行的移动、重命名和删除，由您选择要应用哪些更改',
        '在“统计信息”中查看无标签、无评分的文件数量，单击即可列出',
      ],
      docsLabel: '工具的用法',
      shotAlts: [
        '按组显示内容相同文件的重复文件检测窗口。',
        '列出在 MediaDeck 外部添加、移动或删除的文件的窗口。',
      ],
    },
  },
  featureTabs: {
    search: '搜索',
    tags: '标签',
    map: '地图',
    views: '视图',
  },
  moreTitle: '更多功能',
  moreLead: '让日常整理更加轻松的小细节。',
  more: [
    {
      title: '从缩略图位置打开',
      body: '视频从缩略图对应的画面播放，PDF 和压缩文件从缩略图对应的页面显示。也可以将位置传递给外部程序。',
    },
    {
      title: '视频控制',
      body: '支持播放速度、前进/后退 10 秒、A-B 重复、音轨和字幕切换以及保存截图。',
    },
    {
      title: '直接阅读压缩文件',
      body: '无需解压，即可用 PageUp / PageDown 翻阅 ZIP、7z、RAR 压缩文件中的图像。',
    },
    {
      title: '文件操作',
      body: '按 F2 重命名、在已添加的文件夹内移动或移到回收站。重命名或在已添加的文件夹内移动时，评分和标签会自动保留。',
    },
    {
      title: '与其他应用协作',
      body: '可拖放到资源管理器等应用中进行复制，也支持复制图像本身或文件路径。',
    },
    {
      title: '拖放即添加',
      body: '将文件或文件夹拖放到窗口中，即可将该文件夹添加到媒体库并开始扫描。',
    },
    {
      title: '自定义缩略图',
      body: '可将视频的任意一帧或 PDF 的任意一页设为缩略图，也支持批量重新生成。',
    },
    {
      title: '键盘快捷键',
      body: 'Ctrl+F 跳转到搜索栏，Ctrl+T 新建选项卡，Alt+← 返回上一个搜索条件等。',
    },
    {
      title: '应用内更新',
      body: '无论是 Microsoft Store 版还是便携版，有新版本时都可以直接在应用内更新。',
    },
  ],
  appearanceTitle: '与 Windows 融为一体的外观',
  appearanceLead:
    '采用 Fluent 设计，浅色与深色主题随 Windows 设置自动切换。提供 5 种主题色可选，界面支持 11 种语言。',
  appearanceShotAlt: '以浅色主题和深色主题显示的 MediaDeck 窗口。',
  mediaTitle: '支持的文件',
  mediaLead: '照片、视频、PDF 和压缩文件可在同一个媒体库中统一管理。',
  mediaHead: { kind: '类型', formats: '格式', note: '说明' },
  media: [
    {
      kind: '图像',
      formats:
        'JPEG、PNG、GIF、BMP、TIFF、WebP、HEIF/HEIC、PSD、RAW (ARW, CR2, CR3, DNG, NEF, ORF, PEF, RAF, RW2)、ICO、PCX、Netpbm 等',
      note: '自动读取拍摄时间、相机型号、位置信息等',
    },
    {
      kind: '视频',
      formats: 'MP4、MKV、AVI、MOV、WebM、WMV 等 FFmpeg 可读取的格式',
      note: '可将任意画面设为缩略图',
    },
    { kind: 'PDF', formats: 'PDF', note: '页面预览和缩略图' },
    {
      kind: '压缩文件',
      formats: 'ZIP、7z、RAR',
      note: '无需解压即可将其中图像作为缩略图，并可翻页浏览',
    },
  ],
  mediaNote:
    'WebP、PSD、相机 RAW（ARW、CR2、CR3、DNG、NEF、ORF、PEF、RAF、RW2）、7z 和 RAR 仅在全新安装时默认加入扫描范围。如果您从旧版本更新，或希望读取其他格式，请在设置的“目标扩展名”中添加。',
  specsTitle: '系统要求',
  specsLead: '安装方法和使用说明已整理在文档中。',
  specs: [
    { label: '操作系统', value: 'Windows 10（1809）及更高版本 / Windows 11（x64、ARM64）' },
    { label: '获取方式', value: 'Microsoft Store 或便携版（zip）' },
    {
      label: '显示语言',
      value:
        '简体中文、繁体中文、英语、日语、韩语、德语、西班牙语、法语、葡萄牙语（巴西）、俄语、意大利语',
    },
    { label: '许可证', value: '免费 · 开源（GNU GPL v3.0）' },
  ],
  creditTemplate:
    '屏幕截图中的示例照片和视频来自 {commons}（采用 CC BY、CC BY-SA、CC0 或属于公有领域）。作者和许可证请参阅{credits}。',
  creditLink: '致谢列表',
}

export default home
