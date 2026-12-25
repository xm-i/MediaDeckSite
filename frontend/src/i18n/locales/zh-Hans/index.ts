import contentMeta from 'virtual:content-meta/zh-Hans'
import type { SiteMessages } from '../../types'
import changelog from './changelog'
import common from './common'
import download from './download'
import faq from './faq'
import feedback from './feedback'
import home from './home'
import seo from './seo'

const messages = {
  common,
  home,
  download,
  faq,
  feedback,
  changelog,
  seo,
  contentMeta,
} satisfies SiteMessages

export default messages
