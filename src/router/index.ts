import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import { useLocalStore } from '@/stores'
const routes: Array<RouteRecordRaw> = [
  {
    path: '/vault',
    name: 'Vault',
    component: () => import('@/views/VaultMainDash.vue'),
    beforeEnter: [shouldMobileCancel]
  },
  {
    path: '/plans',
    name: 'Plans',
    component: () => import('@/views/PurchaseDash.vue'),
    beforeEnter: [shouldMobileCancel]
  },
  {
    path: '/v/:owner/:ulid',
    name: 'View File',
    component: () => import('@/views/ViewFileDash.vue')
  },
  {
    path: `/blocked`,
    name: 'Mobile Blocked',
    component: () => import('@/views/NoMobile.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Welcome',
    component: () => import('@/views/VaultWelcomeDash.vue'),
    beforeEnter: [shouldMobileCancel]
  }
]

function shouldMobileCancel() {
  const local = useLocalStore()
 if(local.isMobile) {
   return {name: 'Mobile Blocked'}
 }
}


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
