import { createApp } from 'vue'
import App from './App.vue.off'
import {
  gripApp,
  getKeplrAccountProvider
} from '@stakeordie/griptape.js'

const restUrl = 'https://api.pulsar.griptapejs.com/'
// const restUrl = 'http://tnval.jackaldao.com:1317/'
// const restUrl = 'https://api.tnval.jackaldao.com/'
// const restUrl = 'http://testnet.securesecrets.org:1317/'
const provider = getKeplrAccountProvider()

function runApp () {
  createApp(App).mount('#app')
}

gripApp(restUrl, provider, runApp)


/**
 * ReadPerms()
 * return all perms of requested address
 *
 *
 * WritePerms()
 * receive all perms to write
 * receive all paths to update
 * return success/fail
 *
 *
 *
 */
