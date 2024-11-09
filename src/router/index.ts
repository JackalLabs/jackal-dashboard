import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
const routes: Array<RouteRecordRaw> = [
  {
    path: '/vault',
    name: 'Vault',
    component: () => import('@/views/VaultMainDash.vue'),
    beforeEnter: [checkVaultIsUnlocked]
  },
  {
    path: '/plans',
    name: 'Plans',
    component: () => import('@/views/PurchaseDash.vue'),
  },
  {
    path: '/file/:pathMatch(.*)*',
    name: 'View File',
    component: () => import('@/views/ViewFileDash.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Welcome',
    component: () => import('@/views/VaultWelcomeDash.vue')
  }
]

function checkVaultIsUnlocked() {


  const unlocked =  true
  // const unlocked = false
  if (!unlocked) {
    return { name: 'Welcome' }
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
