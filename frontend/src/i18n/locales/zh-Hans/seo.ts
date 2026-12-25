import type { SeoMessages } from '../../types'

const seo: SeoMessages = {
  pages: {
    '/': {
      title: 'MediaDeck | 适用于 Windows 的媒体管理应用',
      description:
        'MediaDeck 是一款适用于 Windows 的免费开源媒体管理应用。将照片、视频、PDF 和压缩文件集中在同一个媒体库中，通过标签和条件搜索在数万个文件中快速定位。',
    },
    '/download': {
      title: '下载',
      description:
        '通过 Microsoft Store 或便携版（zip）下载 MediaDeck。支持 Windows 10（1809）及更高版本 / Windows 11、x64 和 ARM64，完全免费。',
    },
    '/faq': {
      title: '常见问题',
      description:
        '关于 MediaDeck 的常见问题：费用、Store 版与便携版的区别、媒体库保存位置与备份、支持格式等。',
    },
    '/changelog': {
      title: '更新日志',
      description: 'MediaDeck 各版本的新增与变更内容。',
    },
    '/feedback': {
      title: '反馈',
      description: '向 MediaDeck 开发者提交问题报告、功能建议或使用前的疑问。',
    },
  },
  notFound: {
    title: '找不到页面',
    description:
      'MediaDeck 是一款适用于 Windows 的免费开源媒体管理应用。将照片、视频、PDF 和压缩文件集中在同一个媒体库中，通过标签和条件搜索在数万个文件中快速定位。',
  },
  docsTitleSuffix: '文档',
}

export default seo
