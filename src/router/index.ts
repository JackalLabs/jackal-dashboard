import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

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
  // {
  //   path: '/contact',
  //   name: 'Contact',
  //   component: () =>
  //     import(/* webpackChunkName: "contact" */ '../views/Contact.vue')
  // },
  {
    path: '/rns',
    name: 'RNS',
    component: () =>
      import(/* webpackChunkName: "rns" */ '../views/NameService.vue')
  },
  // {
  //   path: '/governance',
  //   name: 'Governance',
  //   component: () =>
  //     import(/* webpackChunkName: "governance" */ '../views/Governance.vue')
  // },
  {
    path: '/billing',
    name: 'Billing',
    component: () =>
      import(/* webpackChunkName: "billing" */ '../views/Billing.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Home',
    component: () =>
      import(/* webpackChunkName: "home" */ '../views/Home.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
