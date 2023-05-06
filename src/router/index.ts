import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/legal',
    name: 'Legal',
    component: () =>
      import('@/views/LegalNotices.vue')
  },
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
      import('@/views/NameServiceDash.vue')
  },
  {
    path: '/governance',
    name: 'Governance',
    component: () =>
      import('@/views/GovDash.vue')
  },
  {
    path: '/staking',
    name: 'Staking',
    component: () =>
      import('@/views/StakingDash.vue')
  },
  {
    path: '/billing',
    name: 'StorageBilling',
    component: () =>
      import('@/views/StorageBillingPanel.vue')
  },
  {
    path: '/airdrop',
    name: 'AirdropClaim',
    component: () =>
      import('@/views/AirdropClaimPanel.vue')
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
