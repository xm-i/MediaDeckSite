import type { DownloadMessages } from '../../types'

const download: DownloadMessages = {
  title: '下载',
  lead: 'MediaDeck 完全免费，提供 Microsoft Store 版和便携版（zip），两者功能完全相同。',
  latest: (version, date) => `最新版本 ${version}（${date} 发布）`,
  changelog: '更新日志',
  storeTitle: 'Microsoft Store 版',
  storeRecommended: '推荐',
  storeButton: '从 Microsoft Store 获取',
  storePoints: [
    '从 Store 安装即可直接使用',
    '可通过 Store 或应用内的更新通知进行更新',
    '卸载请前往 Windows“设置”→“应用”',
  ],
  portableTitle: '便携版（zip）',
  portableX64: '下载 x64 版',
  portableArm64: '下载 ARM64 版',
  archHint: '绝大多数电脑请使用 x64 版。搭载 Snapdragon 等 ARM 处理器的电脑请选择 ARM64 版。',
  portablePoints: [
    '无需安装，解压 zip 后运行 MediaDeck.exe 即可使用',
    '发布新版本时应用内会收到通知，并可直接更新',
    '启动时添加 --base 参数，可指定媒体库（设置、数据库、缩略图）的保存位置',
  ],
  smartScreenTitle: '如果显示“Windows 已保护你的电脑”',
  smartScreenBody:
    '便携版未进行代码签名，首次运行时可能会弹出 Microsoft Defender SmartScreen 警告。',
  smartScreenSteps: ['单击“更多信息”', '单击“仍要运行”'],
  requirementsTitle: '系统要求',
  requirements: [
    { label: '操作系统', value: 'Windows 10 版本 1809 或更高版本 / Windows 11' },
    { label: 'CPU', value: 'x64 或 ARM64' },
    { label: '显示语言', value: '11 种语言（可在应用内切换，或跟随系统）' },
    { label: '费用', value: '免费（GNU GPL v3.0 开源）' },
  ],
  sourceTitle: '源代码',
  sourceBody: '源代码已在 GitHub 上公开，各版本的源码可通过对应的发布标签获取。',
  sourceLink: 'GitHub 仓库',
  olderLink: '历史版本',
}

export default download
