import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Billing from '@/views/StorageBilling.vue'

const routes: Array<RouteRecordRaw> = [
  // {
  //   path: '/assets',
  //   name: 'Assets',
  //   component: () =>
  //     import(/* webpackChunkName: "assets" */ '../views/Assets.vue')
  // },
  // {
  //   path: '/tagged',
  //   name: 'Tagged',
  //   component: () =>
  //     import(/* webpackChunkName: "tagged" */ '../views/Tagged.vue')
  // },
  {
    path: '/shared',
    name: 'Shared',
    component: () =>
      import(/* webpackChunkName: "shared" */ '../views/Shared.vue')
  },
  // {
  //   path: '/integrations',
  //   name: 'Integrations',
  //   component: () =>
  //     import(/* webpackChunkName: "integrations" */ '../views/Integrations.vue')
  // },
  {
    path: '/storage',
    name: 'Storage',
    component: () =>
      import(/* webpackChunkName: "storage" */ '../views/Storage.vue')
  },
  {
    path: '/rns',
    name: 'NameService',
    component: () =>
      import(/* webpackChunkName: "rns" */ '../views/NameService.vue')
  },
  {
    path: '/governance',
    name: 'GovAndStaking',
    component: () =>
      import(/* webpackChunkName: "governance" */ '../views/GovAndStaking.vue')
  },
  {
    path: '/billing',
    name: 'StorageBilling',
    component: () =>
      import(/* webpackChunkName: "billing" */ '../views/StorageBilling.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Home',
    component: () =>
      import(/* webpackChunkName: "home" */ '../views/HomePage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
