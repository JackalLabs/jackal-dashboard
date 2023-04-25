<template>
  <div id="prod" ref="appRoot" :class="!data.leftMenuActive && 'no-left-menu'">
    <div v-if="data.activeStore === null" class="patience">
      <img
        class="loading-animation"
        src="./assets/images/jackal_loader_dark.gif"
      />
      <h1>Loading...</h1>
    </div>
    <div v-else class="app-container">
      <ProgressLinear v-if="data.processing"/>
      <LeftMenu
        v-if="mainNavSet"
        :current="currNavPath"
        :activeStore="data.activeStore"
      />
      <UtilsLeftMenu v-else :current="currNavPath" />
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
      <LoadingModule
        v-if="data.showLoading"
        :activeStore="data.activeStore"
        :message="data.loading.message"
        :runRight="data.loading.runRight"
      />
    </div>
    <AlertsModule
      v-if="data.showAlerts"
      :error="data.alerts.error"
      :message="data.alerts.message"
    />

  </div><!-- #prod -->
</template>

<script lang="ts" setup>
import { computed, onMounted, ref, watch } from 'vue'
import type { Ref } from 'vue'
import { useRoute } from 'vue-router'

import AlertsModule from '@/components/AlertsModule.vue'
import LoadingModule from '@/components/LoadingModule.vue'
import LeftMenu from '@/components/LeftMenu.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'

import type IAlertsEvent from '@/interfaces/IAlertsEvent'
import PStore, { getStore, setStore } from '@/pseudovuex'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'
import UtilsLeftMenu from '@/components/UtilsLeftMenu.vue'
import type ILoadingEvent from '@/interfaces/ILoadingEvent'
import { readLocalStorage, setDelay } from '@/helpers/util'
import config from '@/config'

const { bus } = useEventsBus()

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
  loading: {
    message: string;
    runRight: boolean;
  };
  showLoading: boolean;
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
  loading: {
    message: '',
    runRight: false
  },
  showLoading: false,
  leftMenuActive: true,
  loadComplete: false,
  processing: false
})
const appRoot: Ref<HTMLElement | null> = ref(null)

const mainNavSet = computed(() => !currNavPath.value.match(/utils/))

watch(() => bus.value.get('alerts'), (val: IAlertsEvent[]) => {
  const [alertsEventBus] = val || []
  alertsEventListener(alertsEventBus)
})
watch(() => bus.value.get('loading'), (val: ILoadingEvent[]) => {
  const [loadingEventBus] = val || []
  loadingEventListener(loadingEventBus)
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
  const deployMode: string = import.meta.env.MODE
  console.log(deployMode)
  const { keplrConfig, signerChain, enabledChains, queryAddr, txAddr } = config[deployMode]

  await window.keplr.experimentalSuggestChain(keplrConfig)
    .catch(err => {
      console.error(err)
    })
  const createdStore = await PStore.initStore({
    signerChain,
    enabledChains,
    queryAddr,
    txAddr
  })
    .catch(err => {
      throw err
    })
  setStore(createdStore)
  const activeStore: IPseudovuex = await getStore()
  const rnsNames = await activeStore.getAllOwnedRnsNames()
  activeStore.setPrimaryRns(rnsNames.free?.name || activeStore.globalWallet.getJackalAddress())
  data.value.activeStore = activeStore
}

async function alertsEventListener (alertsData: IAlertsEvent) {
  data.value.alerts = alertsData
  data.value.showAlerts = true

  // wait 5sec before unmounting AlertsModule
  await setDelay(5000)
  data.value.showAlerts = false
  data.value.alerts = { message: '', error: false }
}
async function loadingEventListener (loadingData: ILoadingEvent | null) {
  if (loadingData) {
    data.value.loading = loadingData
    data.value.showLoading = true
  } else {
    data.value.showLoading = false
    data.value.loading = { message: '', runRight: false }
  }
}
function loadLocalStores () {
  if (!data.value.activeStore) {
    return
  } else {
    if (readLocalStorage('defaultRns')) {
      data.value.activeStore.setPrimaryRns(readLocalStorage('defaultRns') || '')
    }
    if (readLocalStorage('defaultProvider')) {
      data.value.activeStore.globalFileIo.forceProvider({
        address: '',
        ip: readLocalStorage('defaultProvider') || '',
        totalspace: '',
        burnedContracts: '',
        creator: '',
        keybaseIdentity: '',
        authClaimers: []
      })
    }
  }
}

onMounted(async () => {
  while (!window) {
    continue
  }
  await initPackage()
    .catch(err => {
      console.warn('App initPackage() critical error')
      console.error(err)
      alert(err)
    })
  loadLocalStores()
  data.value.loadComplete = true
})
</script>

<style lang="scss">
@import '@/assets/css/jackal.scss';

// Erin hacky
.patience {

  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9;
  padding:0;
  margin:0;
  text-align:center;
}

.patience .loading-animation {
  width: 100%;
  height:auto;
  display: inline-block;
  padding:0;
  margin:3rem 0 0 0;
}
.patience .loading-animation img{
  display:block;
  width: 100%;
}

.patience h1 {
  width: 100%;
  text-align: center;
  display: block;
  font-size: 4rem;
  padding-top:2rem;
}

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
  height:100%;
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
  padding: 1rem 3rem 3rem;
}



/** **/
aside {
  height: 100%;
  width: 256px;
  flex: 0 0 256px;
  padding: 0 1em 0 0;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: flex-start;
}


aside .box {
  padding: 1rem;
  background:var(--clr-box-bg) ;
  width:100%;
  color:#C4C9D4;
}

aside .box h2 {
  color:var(--clr-white);
  font-size:1.25rem;
  letter-spacing: .5px;
}

[curr-mode="light"] aside .box h2 {color:var(--clr-app-bg)}


</style>
