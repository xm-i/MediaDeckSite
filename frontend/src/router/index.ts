import type { RouteRecordRaw, RouterScrollBehavior } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { docPages } from '@/docs/pages'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/docs',
    name: 'docs',
    component: () => import('../views/DocsView.vue'),
    children: [
      { path: '', redirect: '/docs/getting-started' },
      ...docPages.map((page) => ({ path: page.slug, component: page.component })),
    ],
  },
  {
    path: '/download',
    name: 'download',
    component: () => import('../views/DownloadView.vue'),
  },
  {
    path: '/feedback',
    name: 'feedback',
    component: () => import('../views/FeedbackView.vue'),
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('../views/FaqView.vue'),
  },
  {
    path: '/changelog',
    name: 'changelog',
    component: () => import('../views/ChangelogView.vue'),
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('../views/PrivacyView.vue'),
  },
  // ページを移動・改名したときは、旧パスからのリダイレクトをここに追加する
  // 例: { path: '/docs/old-name', redirect: '/docs/new-name' },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]

export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (to.hash) {
    return { el: to.hash, behavior: 'smooth' }
  }
  return savedPosition || { top: 0 }
}
