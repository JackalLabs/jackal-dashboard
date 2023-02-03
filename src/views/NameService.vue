<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <template v-if="!props.activeStore.globalWallet.getRnsInitStatus()">
<!--    <template v-if="true">-->
      <div class="main-container">
        <main>
          <h1>Retriever Name Service</h1>
          <p>Initialize Service?</p>
          <button @click="initRNS">Run</button>
<!--          <button>Disabled</button>-->
        </main>
      </div>
    </template>

    <template v-if="props.activeStore.globalWallet.getRnsInitStatus() && data.bootDone.value">
      <div class="main-container tabs">
        <main>
          <h1 id="tablabel">Retriever Name Service</h1>
          <div role="tablist" aria-labelledby="tablabel" class="automatic">
            <button
              id="owned-tab"
              type="button"
              role="tab"
              aria-selected="true"
              aria-controls="ownedtabpanel"
              @click="changeActiveTab('ownedtabpanel')"
            >
              <h2>Owned RNS Addresses</h2>
            </button>
            <button
              id="market-tab"
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="markettabpanel"
              tabindex="-1"
              @click="changeActiveTab('markettabpanel')"
            >
              <h2>RNS Marketplace</h2>
            </button>
          </div>

          <div
            id="ownedtabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="owned-tab"
            v-if="data.currentTab.value === 'ownedtabpanel'"
          >
            <button
              class="primary-btn"
              @click="openRegistration">
              Register
            </button>
            <ul>
              <li>
                {{ data.freeRns.value.name }} (Free) : {{ data.freeRns.value.expires }}
              </li>
              <li v-for="(name, index) in boughtRnsNames" :key="index">
                {{ name }} : {{ rns.boughtRns.value[name].expires }}
                <button
                  class="primary-btn"
                  @click="listRns(name)"
                >
                  List
                </button>
                <button
                  class="primary-btn"
                  @click="delistRns(name)"
                >
                  Unlist
                </button>
              </li>
            </ul>
          </div>

          <div
            id="markettabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="market-tab"
            v-if="data.currentTab.value === 'markettabpanel'"
          >
            <ul>
              <li v-for="(name, index) in forSaleRnsNames" :key="index">
                {{ name }} | Mine: {{ rns.forSaleRns.value[name].mine }}
                <button
                  class="primary-btn"
                  @click="buyRns(name)">
                  Buy
                </button>
                <button
                  class="primary-btn"
                  @click="bidRns(name, '444')">
                  Bid
                </button>
              </li>
            </ul>
          </div>
        </main>
      </div>
    </template>
    <RnsPurchaseModal v-if="data.purchasing.value" :func="registerRns" />
  </div>
</template>

<script setup lang="ts">
import RnsPurchaseModal from '@/components/Modals/RnsPurchaseModal.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { computed, onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type {
  IRnsExpandedForSaleHashMap,
  IRnsOwnedHashMap,
  IRnsOwnedItem,
  IRnsRecordItem,
  IRnsRegistrationItem
} from 'jackal.js/dist/interfaces'
import { sortReversed, sortStandard } from '@/helpers/util'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IRnsStore {
  boughtRns: Ref<IRnsOwnedHashMap>,
  forSaleRns: Ref<IRnsExpandedForSaleHashMap>
}
interface IDataStore {
  freeRns: Ref<IRnsOwnedItem>,
  sortByAlpha: Ref<boolean>,
  placeholder: string[],
  currentTab: Ref<string>,
  bootDone: Ref<boolean>,
  purchasing: Ref<boolean>
}

const rns: IRnsStore = {
  boughtRns: ref({}),
  forSaleRns: ref({})
}
const data: IDataStore = {
  freeRns: ref(rns.boughtRns.value.free),
  sortByAlpha: ref(true),
  placeholder: ['a', 'b', 'c'],
  currentTab: ref('ownedtabpanel'),
  bootDone: ref(false),
  purchasing: ref(false)
}

const boughtRnsNames = computed(() => {
  const { free, ...bought } = rns.boughtRns.value
  const boughtKeys = Object.keys(bought)
  return (data.sortByAlpha.value) ? boughtKeys.sort(sortStandard) : boughtKeys.sort(sortReversed)
})
const forSaleRnsNames = computed(() => {
  const forSaleKeys = Object.keys(rns.forSaleRns.value)
  return (data.sortByAlpha.value) ? forSaleKeys.sort(sortStandard) : forSaleKeys.sort(sortReversed)
})

// const rnsDefaults: IRnsRegistrationItem = {
//   nameToRegister: '',
//   yearsToRegister: 1,
//   data: "{}"
// }

function openRegistration () {
  data.purchasing.value = true
}

async function initRNS () {
  const msg = props.activeStore.globalRns.makeRnsInitMsg()
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
  await bootRNS()
  props.activeStore.globalWallet.setRnsInitStatus(true)
}
async function bootRNS () {
  await buildNames()
  data.freeRns.value = rns.boughtRns.value.free
  props.activeStore.setPrimaryRns(data.freeRns.value.name)
  data.bootDone.value = true
}

async function buildNames () {
  rns.boughtRns.value = await props.activeStore.getAllOwnedRnsNames()
  rns.forSaleRns.value = await props.activeStore.getAllForSaleRnsNames()
}

function changeActiveTab (tab: string): void {
  data.currentTab.value = tab
}

onMounted(() => {
  if (props.activeStore.globalWallet.getRnsInitStatus()) {
    bootRNS()
  }
})

// async functions relating to rnsHandler in jackal.js

async function acceptBid(rns: string, from: string) {
  triggerLoadingEvent('Accepting Offer', true)
  const msg = props.activeStore.globalRns.makeAcceptBidMsg(rns, from)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function addRecord(recordValues: IRnsRecordItem) {
  triggerLoadingEvent('TBD')
  const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function bidRns(rns: string, bid: string) {
  triggerLoadingEvent('Submitting Offer')
  const msg = props.activeStore.globalRns.makeBidMsg(rns, `${bid}ujkl`)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function buyRns (rns: string) {
  triggerLoadingEvent('Purchasing Listing')
  console.log('buyRns')
  console.dir(rns)
  // const msg = props.activeStore.globalRns.makeBuyMsg(`${rns}.jkl`)
  const msg = props.activeStore.globalRns.makeBuyMsg(rns)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await buildNames()
}

async function cancelBidRns(rns: string) {
  triggerLoadingEvent('Cancelling Offer')
  const msg = props.activeStore.globalRns.makeCancelBidMsg(rns)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function delistRns (rns: string) {
  triggerLoadingEvent('Removing From Marketplace')
  const msg = props.activeStore.globalRns.makeDelistMsg(rns)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await buildNames()

  // data.forSale.value = data.forSale.value.filter((entry) => entry !== rns)
}

async function deleteRecord(rns: string) {
  triggerLoadingEvent('Deleting RNS Address')
  const msg = props.activeStore.globalRns.makeDelRecordMsg(rns)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function listRns (rns: string) {
  const price = prompt('Enter Sell Price') as string || ''
  if (!price) {
    triggerAlertsEvent('RNS Listing Cancelled', true)
    return
  }

  triggerLoadingEvent('Listing RNS Address On Marketplace')
  // TODO - Make this jkl not ujkl
  const msg = props.activeStore.globalRns.makeListMsg(rns, `${price}ujkl`)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await buildNames()
  // TODO make add conditional to success
  // data.forSale.value.push(rns)
}

async function registerRns (regBundle: IRnsRegistrationItem) {
  data.purchasing.value = false
  if (!regBundle) {
    triggerAlertsEvent('RNS Registration Cancelled', true)
    return
  } else if (!regBundle.data || !regBundle.nameToRegister || !regBundle.yearsToRegister) {
    triggerAlertsEvent('RNS Registration Incomplete, Aborting...', true)
    return
  } else {
    triggerLoadingEvent('Registering New RNS')
    const msg = props.activeStore.globalRns.makeNewRegistrationMsg(regBundle)
    await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
      .catch(err => {
        console.error(err)
        triggerLoadingEvent()
      })
    triggerLoadingEvent()
    await buildNames()
  }
}

async function transferRns(rns: string, receiver: string) {
  triggerLoadingEvent(`Sending ${rns} to ${receiver}`)
  const msg = props.activeStore.globalRns.makeTransferMsg(rns, receiver)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg])
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await buildNames()
}

</script>

<style lang="scss">

.primary-btn{
  padding: .5rem 2rem;
  margin: 0.2rem;
  border-radius: .5rem;
  // border: 1px solid #040D21; in app.vue
  background-color: #258181;
  color: #FFFFFF;
  font-weight: bold;
  border:1px solid transparent;
}

.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}

</style>
