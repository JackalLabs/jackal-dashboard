import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Vue3Toastify, { toast } from 'vue3-toastify'
import type { ToastContainerOptions } from 'vue3-toastify'

import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia()

const toastConfig: ToastContainerOptions = {
  autoClose: 2000,
  limit: 8,
  containerId: toast.POSITION.BOTTOM_RIGHT,
  position: toast.POSITION.BOTTOM_RIGHT,
}

app.directive('outside', {
  mounted(el, binding) {
    el.clickOutsideEvent = function (event: any) {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event, el)
      }
    }
    document.body.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el) {
    document.body.removeEventListener('click', el.clickOutsideEvent)
  }
})

app
  .use(router)
  .use(pinia)
  .use(Vue3Toastify, toastConfig)
  .mount('#app')
