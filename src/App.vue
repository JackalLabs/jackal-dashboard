<template>
  <div id="prod" ref="appRoot" :class="!data.leftMenuActive && 'no-left-menu'">
   

      <div v-if="data.activeStore === null" class="patience">
        <img
          class="loading-animation"
          src="./assets/images/jackal_loader_light.gif"
        />
      </div>

      <div v-else class="app-container">
        <ProgressLinear v-if="data.processing"/>
        <LeftMenu :current="currNavPath" />
        
        <div class="app-body">
         
            <Suspense>
              <router-view
                :activeStore="data.activeStore"
                @alerts="alertsEventListener"
                @loadEnd="processingStatus(false)"
                @loadStart="processingStatus(true)"
              />
            </Suspense>

        </div>
      </div>
   
    <AlertsModule
      v-if="data.showAlerts"
      :error="data.alerts.error"
      :message="data.alerts.message"
    />
  </div><!-- #prod -->
</template>

<script lang="ts" setup>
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

const {bus} = useEventsBus()

import SettingsIcon from '@/assets/svg/SettingsIcon.vue'

window.addEventListener('keplr_keystorechange', () => {
  console.log('Key store in Keplr is changed. Refreshing...')
  window.location.reload()
})

interface IDataStore {
  activeStore: null | IPseudovuex;
  alerts: {
    message: string;
    error: boolean;
  };
  showAlerts: boolean;
  leftMenuActive: boolean;
  loadComplete: boolean;
  processing: boolean;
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

watch(() => bus.value.get('alerts'), (val) => {
  const [alertsEventBus] = val || []
  // alertsEventListener({message: alertsEventBus.message, error: alertsEventBus.error})
  alertsEventListenerTest({message: alertsEventBus.message, error: alertsEventBus.error, active: !data.value.showAlerts})
})
watch(() => bus.value.get('progress'), () => {
  data.value.processing = !data.value.processing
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
  activeStore.setPrimaryRns(
    rnsNames.length ? rnsNames[0] : activeStore.globalWallet.getJackalAddress()
  )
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
  console.log("ping")
  // data.value.leftMenuActive = !data.value.leftMenuActive
}

async function alertsEventListener (alertsData: IAlertsEvent) {
  data.value.alerts = alertsData
  data.value.showAlerts = true

  // wait 5sec before unmounting AlertsModule
  await new Promise((resolve) => setTimeout(resolve, 5000))
  data.value.showAlerts = false
  data.value.alerts = {message: '', error: false}
}

async function alertsEventListenerTest (alertsData: IAlertsEventTest) {
  const {message, error} = alertsData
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
@import '@/assets/css/jackal.scss';


// outline
// .app-container {
//   .app-nav {
//     ul > li > a > .icon + .text {}
//   }
//   .app-body {
//     .infobox {
//       .bread {}
//       .accountinfo {}
//     }
//   }
// }


/************** App Skel **************/
.app-container {
  background: var(--clr-app-bg);
  color: var(--clr-app-color);
  width: 100vw;
  height: 100vh;
  box-sizing: border-box;
  overflow: auto;
  display: flex;
  justify-content:stretch;
}
.app-body {
  flex: 1 1 calc(100% - 256px);
}
.app-nav {
  flex: 0 0 256px;
  display: flex;
  height:100vh;
  z-index: 9;
}

[curr-mode="light"] .app-container {
  background: var(--clr-app-color);
  color: var(--clr-app-bg);
}

.main-container {
  display: flex;
  flex-wrap: nowrap;
}
main {
  flex: 1 1 auto;
  padding: 1rem 5rem 3rem;
}



/** **/
aside {
  width: 256px;
  flex: 0 0 256px;
  padding: 1rem 0 3rem;
  /*   min-height:300vh; */
}

aside > * {
  margin-right: 1rem;
}
ul.aside {
  padding-left: 1.5rem;
  list-style-type: disc;
}


</style>
