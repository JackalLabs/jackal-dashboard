import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import Home from '../views/Home.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/tagged',
    name: 'Tagged',
    component: () => import(/* webpackChunkName: "tagged" */ '../views/Tagged.vue')
  },
  {
    path: '/shared',
    name: 'Shared',
    component: () => import(/* webpackChunkName: "shared" */ '../views/Shared.vue')
  },
  {
    path: '/integrations',
    name: 'Integrations',
    component: () => import(/* webpackChunkName: "integrations" */ '../views/Integrations.vue')
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import(/* webpackChunkName: "contact" */ '../views/Contact.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
