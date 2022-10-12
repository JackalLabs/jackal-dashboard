import { createApp } from 'vue'
import App from './App.vue'

import router from './router'
// import store from './store'

function runApp () {
  // createApp(App).use(store).use(router).mount('#app')
  createApp(App).use(router).mount('#app')
}
runApp()
