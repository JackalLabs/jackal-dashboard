<template>
  <div id="prod" :class="!this.leftMenuActive && 'no-left-menu'">
    <div class="patience" v-if="!loadComplete">
      <img class="loading-animation" src="./assets/images/jackal_loader_light.gif" />
    </div>
    <ProgressLinear v-if="loadComplete && loadingStatus" />
    <LeftMenu
      v-if="loadComplete"
      :current="currNavPath"
      v-on:toggleMenu="toggleLeftMenu"
    />
    <router-view
      v-if="loadComplete"
      v-on:notification="notificationEventListener"
    />
    <RightMenu
      v-if="loadComplete && !isBilling"
      v-on:notification="notificationEventListener"
    />
    <NotificationModule
      v-if="showNotification"
      :message="notification.message"
      :error="notification.error"
    />
  </div>
</template>

<script lang="ts">
import Img from '@/assets/svg/icons/img.vue'
import { Options, Vue } from 'vue-class-component'
import { useRoute } from 'vue-router'
import { Window as KeplrWindow } from '@keplr-wallet/types'

import LeftMenu from '@/components/LeftMenu.vue'
import RightMenu from '@/components/RightMenu.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'
import NotificationModule from '@/components/NotificationModule.vue'

import INotificationEvent from '@/interfaces/INotificationEvent'
import { IStorageClientUsage, IPayData } from 'jackal.js'
import { JackalLocalnetConfig, JackalMainnetConfig } from '@/helpers/globals'
import PStore, { getStore, setStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

window.addEventListener('keplr_keystorechange', () => {
  console.log('Key store in Keplr is changed. Refreshing...')
  window.location.reload()
})

declare global {
  interface Window extends KeplrWindow {
    xxx?: null
  }
}

@Options({
  components: {
    Img,
    LeftMenu,
    RightMenu,
    ProgressLinear,
    NotificationModule
  },
  data: () => ({
    activeStore: null,
    notification: {
      message: 'placeholder',
      error: false
    },
    showNotification: false,
    betaVersion: '6_7_23.2',
    leftMenuActive: true,
    loadComplete: false
  }),
  methods: {
    async initPackage() {
      if (!window.keplr) {
        await this.notificationEventListener({
          message: 'Keplr must be installed!',
          error: true
        })
        throw new Error('Keplr must be installed!')
      }

      // await window.keplr.experimentalSuggestChain(JackalLocalnetConfig)
      await window.keplr.experimentalSuggestChain(JackalMainnetConfig)

      setStore(
        await PStore.initStore({
          signerChain: 'jackal-1',
          enabledChains: ['jackal-1'],
          // queryAddr: 'http://localhost:9091',
          // txAddr: 'http://localhost:26657'
          queryAddr: 'http://grpc.jackalprotocol.com:9099',
          txAddr: 'https://rpc.jackalprotocol.com'
        })
      )
      const activeStore = getStore() as IPseudovuex
      const { globalFileIo, globalRns, globalStorage, globalWallet, currDir } = activeStore

      if (!globalWallet.checkIfInit()) {
        alert('New Account Detected, please click ok to initialize the account')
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
      activeStore.setCurrDir(
        await globalFileIo.downloadFile(
          'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
          globalWallet.getJackalAddress(),
          true
        )
      )
      const clientUsage:IStorageClientUsage = (await globalStorage.getClientUsage(
        globalWallet.getJackalAddress()
      )) as IStorageClientUsage // TODO: ISTORAGECLIENTUSAGE
      // console.log(clientUsage.usage)

      const p = await globalStorage.getGetPayData(
        globalWallet.getJackalAddress()
      )
      if (p) {
        const payData = p
        activeStore.setUsage({
          address: globalWallet.getJackalAddress(),
          bytes: Number(payData.bytes),
          used: Number(clientUsage.usage),
          expires: Number(payData.blocksRemaining)
        })
      }

      this.activeStore = activeStore
      console.log(currDir)
    },
    toggleLeftMenu() {
      this.leftMenuActive = !this.leftMenuActive
    },
    async notificationEventListener(data: INotificationEvent) {
      this.showNotification = true
      this.notification = data

      // wait 5sec before unmounting NotificationModule
      await new Promise((resolve) => setTimeout(resolve, 5000))
      this.showNotification = false
    }
  },
  computed: {
    currNavPath() {
      return useRoute().path || '/'
    },
    isBilling() {
      return useRoute().name === 'Billing'
    }
  },
  async mounted() {
    window.onload = async () => {
      await this.initPackage()
      this.loadComplete = true
    }
  }
})
export default class App extends Vue {}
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
