<template>
  <div id="prod" :class="!this.leftMenuActive && 'no-left-menu'">
    <ProgressLinear v-if="getLoadingStatus"/>
    <LeftMenu :current="currNavPath" v-on:toggleMenu="toggleLeftMenu"/>
    <router-view v-if="loadComplete"/>
    <RightMenu v-if="loadComplete" v-on:notification="notificationEventListener"/>
    <NotificationModule v-if="showNotification" :message="notification.message" :error="notification.error" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import { useRoute } from 'vue-router'
import { Window as KeplrWindow } from '@keplr-wallet/types'

import LeftMenu from '@/components/LeftMenu.vue'
import RightMenu from '@/components/RightMenu.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'
import NotificationModule from '@/components/NotificationModule.vue'

import INotificationEvent from '@/interfaces/INotificationEvent'
import { JackalLocalnetConfig } from '@/helpers/globals'
import { handlers, initFileIo, initRns, initWallet, setCurrentFolder, setPrimaryRns } from '@/pseudostore'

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
    LeftMenu,
    RightMenu,
    ProgressLinear,
    NotificationModule
  },
  data: () => ({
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
    async initPackage () {
      if (!window.keplr) {
        await this.notificationEventListener({ message: 'Keplr must be installed!', error: true })
        throw new Error('Keplr must be installed!')
      }

      // todo - remove after testnet
      // todo - update to jackal testnet
      await window.keplr.experimentalSuggestChain(JackalLocalnetConfig)

      await initWallet({
        signerChain: 'canine-1',
        enabledChains: ['canine-1'],
        queryAddr: 'http://localhost:1317',
        txAddr: 'http://localhost:26657'
      })

      await initFileIo()
      await initRns()
      const { globalFileIo, globalRns, globalWallet } = handlers

      if (!globalFileIo || !globalRns || !globalWallet) throw new Error()

      if (!globalWallet.checkIfInit()) {
        alert('New Account Detected, please click ok to initialize the account')
        await globalWallet.initAccount()
        const existingNames = await globalRns.findExistingNames()
        if (existingNames.length > 1) {
          alert('you need to select a primary rns name! (todo)')
        } else {
          setPrimaryRns(existingNames[0])
        }
        await globalFileIo.generateInitialDirs(['Home'])
      }

      // todo - verify this logic
      setCurrentFolder('s', 'Home')
    },
    toggleLeftMenu () {
      this.leftMenuActive = !this.leftMenuActive
    },
    async notificationEventListener (data: INotificationEvent) {
      this.showNotification = true
      this.notification = data

      // wait 5sec before unmounting NotificationModule
      await new Promise(resolve => setTimeout(resolve, 5000))
      this.showNotification = false
    }
  },
  computed: {
    currNavPath () {
      return useRoute().path || '/'
    }
  },
  async mounted () {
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

@font-face {
  font-family: "Poppins";
  src: local("Poppins"),
   url(./assets/fonts/Poppins/Poppins-Regular.ttf) format("truetype");
}

@font-face {
  font-family: "PoppinsSemi";
  src: local("PoppinsSemi"),
   url(./assets/fonts/Poppins/Poppins-Medium.ttf) format("truetype");
}

#prod {
  font-family: Poppins;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  background: #040D21;
  height: 100vh;
  width: 100vw;
  color: #C0C5CE;

  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;

  display: grid;
  grid-template-columns: 258px 1fr 352px;
  overflow-x: hidden;
  overflow-y:hidden;
  height: 100vh;
}

.no-left-menu{
  grid-template-columns: min-content 1fr 352px !important;
}

button {
  font-family: PoppinsSemi;
  font-size: medium;
  cursor: pointer;
}
</style>
