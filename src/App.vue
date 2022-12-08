<template>
  <div id="prod" ref="appRoot" :class="!data.leftMenuActive && 'no-left-menu'">
    <div class="patience" v-if="data.activeStore === null">
      <img class="loading-animation" src="./assets/images/jackal_loader_light.gif" />
    </div>
    <div class="main-view" v-else>
      <ProgressLinear v-if="data.processing" />
      <LeftMenu
        :current="currNavPath"
        :toggleMenu="toggleLeftMenu"
      />
      <Suspense>
        <router-view
          :activeStore="data.activeStore"
          @alerts="alertsEventListener"
          @loadStart="processingStatus(true)"
          @loadEnd="processingStatus(false)"

          @alertsTest="alertsEventListenerTest"
          @progressTest="() => data.processing = !data.processing"
        />
      </Suspense>
      <AlertsModule
        v-if="data.showAlerts"
        :message="data.alerts.message"
        :error="data.alerts.error"
      />
<!--      <AlertsModule />-->
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, Ref, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import AlertsModule from '@/components/AlertsModule.vue'
import LeftMenu from '@/components/LeftMenu.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'
import Img from '@/assets/svg/icons/ImgFileIcon.vue'

import type IAlertsEvent from '@/interfaces/IAlertsEvent'
import { JackalLocalnetConfig, JackalMainnetConfig } from '@/helpers/globals'
import PStore, { getStore, setStore } from '@/pseudovuex'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type IAlertsEventTest from '@/interfaces/IAlertsEventTest'
import useEventsBus from '@/helpers/eventBus'
const { bus } = useEventsBus()

window.addEventListener('keplr_keystorechange', () => {
  console.log('Key store in Keplr is changed. Refreshing...')
  window.location.reload()
})

interface IDataStore {
  activeStore: null | IPseudovuex,
  alerts: {
    message: string,
    error: boolean
  },
  showAlerts: boolean,
  leftMenuActive: boolean,
  loadComplete: boolean,
  processing: boolean
}

const data: Ref<IDataStore> = ref({
  activeStore: null,
  alerts: {
    message: 'placeholder',
    error: false
  },
  showAlerts: false,
  leftMenuActive: true,
  loadComplete: false,
  processing: false
})
const appRoot: Ref<HTMLElement | null> = ref(null)

watch(() => bus.value.get('testEvent'), (val) => {
  console.dir(val)
  const [testEventBus] = val || []
  alertsEventListener({ message: testEventBus.message, error: testEventBus.error })
})

const currNavPath = computed(() => useRoute()?.path || '/')
function processingStatus (isProcessing: boolean) {
  data.value.processing = isProcessing
}

async function initPackage () {
  if (!window.keplr) {
    await alertsEventListener({
      message: 'Keplr must be installed!',
      error: true
    })
    throw new Error('Keplr must be installed!')
  }

  await window.keplr.experimentalSuggestChain(JackalLocalnetConfig)
  // await window.keplr.experimentalSuggestChain(JackalMainnetConfig)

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
  const activeStore: IPseudovuex = await getStore()
  const rnsNames = await activeStore.getAllOwnedRnsNames()
  activeStore.setPrimaryRns((rnsNames.length) ? rnsNames[0] : activeStore.globalWallet.getJackalAddress())
  data.value.activeStore = activeStore

  // if (!globalWallet.checkIfInit()) {
  //   alert('New Account Detected, please click ok to initialize the account')
  //   const msg = globalRns.makeFreeRnsMsg()
  //   console.dir(await globalWallet.getProtoHandler().broadcaster([msg]))
  //   // await globalFileIo.generateInitialDirs()
  //   const existingNames = await globalRns.findExistingNames()
  //   if (existingNames.length > 1) {
  //     alert('you need to select a primary rns name! (todo)')
  //   } else {
  //     activeStore.setPrimaryRns(
  //       (await globalRns.findExistingNames())[0].name
  //     )
  //   }
  // } else {
  //   activeStore.setPrimaryRns((await globalRns.findExistingNames())[0].name)
  // }
  //
  // console.log('jkladdr')
  // console.log(globalWallet.getJackalAddress())
  // console.dir(activeStore)
  //
  // await activeStore.setUsage()
  // console.dir(activeStore.usage)

  // activeStore.setCurrDir(
  //   await globalFileIo.downloadFile(
  //     'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
  //     globalWallet.getJackalAddress(),
  //     true
  //   )
  // )

}
function toggleLeftMenu () {
  data.value.leftMenuActive = !data.value.leftMenuActive
}
async function alertsEventListener (alertsData: IAlertsEvent) {
  data.value.alerts = alertsData
  data.value.showAlerts = true

  // wait 5sec before unmounting AlertsModule
  await new Promise((resolve) => setTimeout(resolve, 5000))
  data.value.showAlerts = false
  data.value.alerts = { message: '', error: false }
}
async function alertsEventListenerTest (alertsData: IAlertsEventTest) {
  const { message, error } = alertsData
  data.value.alerts = {message, error}
  data.value.showAlerts = alertsData.active
}

onMounted(async () => {
  // window.onload = async () => {
    await initPackage()
    data.value.loadComplete = true
  // }
})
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

  height: 100vh;
  width: 100vw;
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

.main-view {
  display: flex;
  flex-direction: row;
  overflow-x: hidden;
  overflow-y: hidden;
  height: 100%;
  width: 100%;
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
