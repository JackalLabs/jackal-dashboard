import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/settings',
    name: 'Settings',
    component: () =>
      import('@/views/SettingsPanel.vue')
  },
  {
    path: '/storage',
    name: 'Storage',
    component: () =>
      import('@/views/StorageDash.vue')
  },
  {
    path: '/rns',
    name: 'NameService',
    component: () =>
      import('@/views/NameService.vue')
  },
  {
    path: '/governance',
    name: 'GovAndStaking',
    component: () =>
      import('@/views/GovAndStaking.vue')
  },
  {
    path: '/billing',
    name: 'StorageBilling',
    component: () =>
      import('@/views/StorageBilling.vue')
  },
  {
    path: '/providers',
    name: 'ProviderDash',
    component: () =>
      import('@/views/ProviderDash.vue')
  },
  {
    path: '/airdrop',
    name: 'AirdropClaim',
    component: () =>
      import('@/views/AirdropClaim.vue')
  },
  /** Start Util Routes */
  {
    path: '/utils',
    name: 'UtilsHomePage',
    component: () =>
      import('@/views/UtilsHomePage.vue')
  },
  {
    path: '/utils/tests',
    name: 'TestPanel',
    component: () =>
      import('@/views/TestPanel.vue')
  },
  {
    path: '/utils/providers',
    name: 'ProviderDash',
    component: () =>
      import('@/views/ProviderDash.vue')
  },
  /** End Util Routes */
  {
    path: '/:pathMatch(.*)*',
    name: 'Home',
    component: () =>
      import('@/views/HomePage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
