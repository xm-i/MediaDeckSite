import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LocaleRedirectView from '../views/LocaleRedirectView.vue'
import { docLogicalPath, docPages, loadDocComponent } from '@/docs/pages'
import { loadPrivacyComponent } from '@/content/pages'
import { ensureReleaseNotesLoaded } from '@/data/changelog'
import { LOCALES, localePath, localeSlug, type Locale } from '@/i18n/locales'

function createLocaleRoutes(locale: Locale): RouteRecordRaw[] {
  const slug = localeSlug(locale)
  const prefix = `/${slug}`

  return [
    {
      path: prefix,
      name: `${slug}-home`,
      component: HomeView,
      meta: { locale, logicalPath: '/' },
    },
    {
      path: `${prefix}/docs`,
      name: `${slug}-docs`,
      component: () => import('../views/DocsView.vue'),
      meta: { locale, logicalPath: '/docs' },
      children: [
        { path: '', redirect: localePath(locale, '/docs/getting-started') },
        ...docPages.map((page) => ({
          path: page.slug,
          name: `${slug}-doc-${page.slug}`,
          component: loadDocComponent(locale, page.slug),
          meta: {
            locale,
            logicalPath: docLogicalPath(page.slug),
            docSlug: page.slug,
          },
        })),
      ],
    },
    {
      path: `${prefix}/download`,
      name: `${slug}-download`,
      component: () => import('../views/DownloadView.vue'),
      meta: { locale, logicalPath: '/download' },
    },
    {
      path: `${prefix}/feedback`,
      name: `${slug}-feedback`,
      component: () => import('../views/FeedbackView.vue'),
      meta: { locale, logicalPath: '/feedback' },
    },
    {
      path: `${prefix}/faq`,
      name: `${slug}-faq`,
      component: () => import('../views/FaqView.vue'),
      meta: { locale, logicalPath: '/faq' },
    },
    {
      path: `${prefix}/changelog`,
      name: `${slug}-changelog`,
      component: () => import('../views/ChangelogView.vue'),
      beforeEnter: () => ensureReleaseNotesLoaded(locale),
      meta: { locale, logicalPath: '/changelog' },
    },
    {
      path: `${prefix}/privacy`,
      name: `${slug}-privacy`,
      component: () => import('../views/PrivacyView.vue'),
      meta: { locale, logicalPath: '/privacy', isPrivacy: true },
      children: [
        {
          path: '',
          name: `${slug}-privacy-body`,
          component: loadPrivacyComponent(locale),
          meta: { locale, logicalPath: '/privacy', isPrivacy: true },
        },
      ],
    },
  ]
}

/** プレフィックス無しの入口（`/`）および旧 URL 互換リダイレクト用ルート */
const redirectEntryRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'redirect-root',
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: '/' },
  },
  {
    path: '/download',
    name: 'redirect-download',
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: '/download' },
  },
  {
    path: '/feedback',
    name: 'redirect-feedback',
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: '/feedback' },
  },
  {
    path: '/faq',
    name: 'redirect-faq',
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: '/faq' },
  },
  {
    path: '/changelog',
    name: 'redirect-changelog',
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: '/changelog' },
  },
  {
    path: '/privacy',
    name: 'redirect-privacy',
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: '/privacy', isPrivacy: true },
  },
  {
    path: '/docs',
    name: 'redirect-docs',
    component: LocaleRedirectView,
    meta: {
      isRedirectEntry: true,
      logicalPath: '/docs/getting-started',
      docSlug: 'getting-started',
    },
  },
  ...docPages.map((page) => ({
    path: docLogicalPath(page.slug),
    name: `redirect-doc-${page.slug}`,
    component: LocaleRedirectView,
    meta: { isRedirectEntry: true, logicalPath: docLogicalPath(page.slug), docSlug: page.slug },
  })),
]

export const routes: RouteRecordRaw[] = [
  ...LOCALES.flatMap((locale) => createLocaleRoutes(locale)),
  ...redirectEntryRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { isNotFound: true },
  },
]

export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (to.hash) {
    return { el: to.hash, behavior: 'smooth' }
  }
  return savedPosition || { top: 0 }
}
