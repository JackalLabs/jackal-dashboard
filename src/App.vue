<template>
  <div id="prod" :class="!data.leftMenuActive && 'no-left-menu'">
    <div class="patience" v-if="!data.loadComplete">
      <img class="loading-animation" src="./assets/images/jackal_loader_light.gif" />
    </div>
    <ProgressLinear v-if="data.loadComplete && loadingStatus" />
    <LeftMenu
      v-if="data.loadComplete"
      :current="currNavPath"
      v-on:toggleMenu="toggleLeftMenu"
    />
    <router-view
      v-if="data.loadComplete"
      v-on:notification="notificationEventListener"
    />
    <NotificationModule
      v-if="data.showNotification"
      :message="data.notification.message"
      :error="data.notification.error"
    />
  </div>
</template>

<script setup lang="ts">
import Img from '@/assets/svg/icons/ImgFileIcon.vue'
import { Options, Vue } from 'vue-class-component'
import { useRoute } from 'vue-router'
import type { Window as KeplrWindow } from '@keplr-wallet/types'

import LeftMenu from '@/components/LeftMenu.vue'
import RightMenu from '@/components/RightMenu.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'
import NotificationModule from '@/components/NotificationModule.vue'

import type INotificationEvent from '@/interfaces/INotificationEvent'
import type { IStorageClientUsage, IPayData } from 'jackal.js'
import { JackalLocalnetConfig, JackalMainnetConfig } from '@/helpers/globals'
import PStore, { getStore, setStore } from '@/pseudovuex'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { computed, onMounted } from 'vue'

window.addEventListener('keplr_keystorechange', () => {
  console.log('Key store in Keplr is changed. Refreshing...')
  window.location.reload()
})

declare global {
  interface Window extends KeplrWindow {
    xxx?: null
  }
}
interface IDataStore {
  activeStore: null | IPseudovuex,
  notification: {
    message: string,
    error: boolean
  },
  showNotification: boolean,
  leftMenuActive: boolean,
  loadComplete: boolean
}

const data: IDataStore = {
  activeStore: null,
  notification: {
    message: 'placeholder',
    error: false
  },
  showNotification: false,
  leftMenuActive: true,
  loadComplete: false
}

async function initPackage() {
  if (!window.keplr) {
    await notificationEventListener({
      message: 'Keplr must be installed!',
      error: true
    })
    throw new Error('Keplr must be installed!')
  }

  // await window.keplr.experimentalSuggestChain(JackalLocalnetConfig)
  await window.keplr.experimentalSuggestChain(JackalMainnetConfig)

  setStore(
    await PStore.initStore({
      // signerChain: 'jackal-1',
      // enabledChains: ['jackal-1'],
      signerChain: 'canine-1',
      enabledChains: ['canine-1'],
      queryAddr: 'http://localhost:8091',
      txAddr: 'http://localhost:26657'
      // queryAddr: 'http://rpc.jackalprotocol.com:9091',
      // queryAddr: 'http://grpc-web.jackalprotocol.com:8091',
      // txAddr: 'https://rpc.jackalprotocol.com'
    })
  )
  const activeStore = getStore() as IPseudovuex
  const { globalFileIo, globalRns, globalStorage, globalWallet, currDir } = activeStore

  if (!globalWallet.checkIfInit()) {
    alert('New Account Detected, please click ok to initialize the account')
    const msg = globalRns.makeFreeRnsMsg()
    console.dir(await globalWallet.getProtoHandler().broadcaster([msg]))
    // await globalFileIo.generateInitialDirs()
    const existingNames = await globalRns.findExistingNames()
    if (existingNames.length > 1) {
      alert('you need to select a primary rns name! (todo)')
    } else {
      activeStore.setPrimaryRns(
        (await globalRns.findExistingNames())[0].name
      )
    }
  } else {
    activeStore.setPrimaryRns((await globalRns.findExistingNames())[0].name)
  }

  console.log('jkladdr')
  console.log(globalWallet.getJackalAddress())
  console.dir(activeStore)

  await activeStore.setUsage()
  console.dir(activeStore.usage)

  // activeStore.setCurrDir(
  //   await globalFileIo.downloadFile(
  //     'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
  //     globalWallet.getJackalAddress(),
  //     true
  //   )
  // )

  data.activeStore = activeStore
  console.log(currDir)
}
function toggleLeftMenu() {
  data.leftMenuActive = !data.leftMenuActive
}
async function notificationEventListener(notificationData: INotificationEvent) {
  data.showNotification = true
  data.notification = notificationData

  // wait 5sec before unmounting NotificationModule
  await new Promise((resolve) => setTimeout(resolve, 5000))
  data.showNotification = false
}

const currNavPath = computed(() => useRoute().path || '/')

onMounted(() => {
  window.onload = async () => {
    await initPackage()
    data.loadComplete = true
  }
})

// @Options({
//   // components: {
//   //   Img,
//   //   LeftMenu,
//   //   RightMenu,
//   //   ProgressLinear,
//   //   NotificationModule
//   // },
//   // data: () => ({
//   //   activeStore: null,
//   //   notification: {
//   //     message: 'placeholder',
//   //     error: false
//   //   },
//   //   showNotification: false,
//   //   betaVersion: '6_7_23.2',
//   //   leftMenuActive: true,
//   //   loadComplete: false
//   // }),
//   // methods: {
//   //   async initPackage() {
//   //     if (!window.keplr) {
//   //       await this.notificationEventListener({
//   //         message: 'Keplr must be installed!',
//   //         error: true
//   //       })
//   //       throw new Error('Keplr must be installed!')
//   //     }
//   //
//   //     // await window.keplr.experimentalSuggestChain(JackalLocalnetConfig)
//   //     await window.keplr.experimentalSuggestChain(JackalMainnetConfig)
//   //
//   //     setStore(
//   //       await PStore.initStore({
//   //         // signerChain: 'jackal-1',
//   //         // enabledChains: ['jackal-1'],
//   //         signerChain: 'canine-1',
//   //         enabledChains: ['canine-1'],
//   //         queryAddr: 'http://localhost:8091',
//   //         txAddr: 'http://localhost:26657'
//   //         // queryAddr: 'http://rpc.jackalprotocol.com:9091',
//   //         // queryAddr: 'http://grpc-web.jackalprotocol.com:8091',
//   //         // txAddr: 'https://rpc.jackalprotocol.com'
//   //       })
//   //     )
//   //     const activeStore = getStore() as IPseudovuex
//   //     const { globalFileIo, globalRns, globalStorage, globalWallet, currDir } = activeStore
//   //
//   //     if (!globalWallet.checkIfInit()) {
//   //       alert('New Account Detected, please click ok to initialize the account')
//   //       const msg = globalRns.makeFreeRnsMsg()
//   //       console.dir(await globalWallet.getProtoHandler().broadcaster([msg]))
//   //       // await globalFileIo.generateInitialDirs()
//   //       const existingNames = await globalRns.findExistingNames()
//   //       if (existingNames.length > 1) {
//   //         alert('you need to select a primary rns name! (todo)')
//   //       } else {
//   //         activeStore.setPrimaryRns(
//   //           (await globalRns.findExistingNames())[0].name
//   //         )
//   //       }
//   //     } else {
//   //       activeStore.setPrimaryRns((await globalRns.findExistingNames())[0].name)
//   //     }
//   //
//   //     console.log('jkladdr')
//   //     console.log(globalWallet.getJackalAddress())
//   //     console.dir(activeStore)
//   //
//   //     await activeStore.setUsage()
//   //     console.dir(activeStore.usage)
//   //
//   //     // activeStore.setCurrDir(
//   //     //   await globalFileIo.downloadFile(
//   //     //     'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
//   //     //     globalWallet.getJackalAddress(),
//   //     //     true
//   //     //   )
//   //     // )
//   //
//   //     this.activeStore = activeStore
//   //     console.log(currDir)
//   //   },
//   //   toggleLeftMenu() {
//   //     this.leftMenuActive = !this.leftMenuActive
//   //   },
//   //   async notificationEventListener(data: INotificationEvent) {
//   //     this.showNotification = true
//   //     this.notification = data
//   //
//   //     // wait 5sec before unmounting NotificationModule
//   //     await new Promise((resolve) => setTimeout(resolve, 5000))
//   //     this.showNotification = false
//   //   }
//   // },
//   // computed: {
//   //   currNavPath() {
//   //     return useRoute().path || '/'
//   //   },
//   //   isBilling() {
//   //     return useRoute().name === 'Billing'
//   //   }
//   // },
//   async mounted() {
//     window.onload = async () => {
//       await this.initPackage()
//       this.loadComplete = true
//     }
//   }
// })
// export default class App extends Vue {}
</script>

<style lang="scss">
html body {
  margin: 0;
  padding: 0;
}

:root {
  --app-background-color: #040d21;
  --app-text-color: #c0c5ce;
  --governance-staking-text-color: #ffffff;
  --rightmenu-contents-background-color: #0b152c;
  --rightmenu-wallet-background-color: #0b152c;
  --rightmenu-wallet-border: 2px solid #19202e;
  --rightmenu-dropzone-background-color: #040d21;
}

[curr-mode='light'] {
  --app-background-color: #FFFFFF;
  --app-text-color: #040D21;
  --governance-staking-text-color: #040D21;
  --rightmenu-contents-background-color: #ebedf6;
  --rightmenu-wallet-background-color: #FFFFFF;
  --rightmenu-wallet-border: 2px solid #ebedf6;
  --rightmenu-dropzone-background-color: #bad5e0;
}

@font-face {
  font-family: 'Poppins';
  src: local('Poppins'),
    url(./assets/fonts/Poppins/Poppins-Regular.ttf) format('truetype');
}

@font-face {
  font-family: 'PoppinsSemi';
  src: local('PoppinsSemi'),
    url(./assets/fonts/Poppins/Poppins-Medium.ttf) format('truetype');
}

#prod {
  font-family: Poppins;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  background: var(--app-background-color);
  transition: 0.3s;
  height: 100vh;
  width: 100vw;
  color: var(--app-text-color);

  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;

  display: flex;
  flex-direction: row;
  // grid-template-columns: 258px 1fr 352px;
  overflow-x: hidden;
  overflow-y: hidden;
  height: 100vh;
}

.patience {
  height: 100%;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
}
.patience > img {
  width: 500px;
  padding-left: 200px;
}
.no-left-menu {
  grid-template-columns: min-content 1fr 352px !important;
}

button {
  font-family: PoppinsSemi;
  font-size: medium;
  cursor: pointer;
}

// component specific styles
// should be kept in app.vue or component vue files?
.staking-active {
  color: var(--governance-staking-text-color);
  transition: 0.3s;
}

.right-menu > .contents > * {
  background: var(--rightmenu-contents-background-color);
  color: var(--app-text-color);
  transition: 0.3s;
}

#app-wallet {
  background: var(--rightmenu-wallet-background-color);
  border: var(--rightmenu-wallet-border);
  color: var(--app-text-color);
}

.dropzone {
  background: var(--rightmenu-dropzone-background-color);
  transition: 0.3s;
}

.primary-btn {
  border: 1px solid var(--rightmenu-dropzone-background-color);
  transition: border 0.3s;
}

.primary-btn:hover:not(.disabled) {
  background: var(--rightmenu-wallet-background-color);
  color: var(--governance-staking-text-color);
}

.breadcrumbs,
.settings-btn {
  background: var(--rightmenu-wallet-background-color);
  color: var(--app-text-color);
  border: 1px solid var(--rightmenu-dropzone-background-color);
  transition: 0.3s;
}
</style>
