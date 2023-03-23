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
          <div role="tablist" aria-labelledby="tablabel" class="automatic nameservicevue">
            <button
              id="owned-tab"
              type="button"
              role="tab"
              aria-selected="true"
              aria-controls="ownedtabpanel"
              class="primary-btn"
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
              class="primary-btn"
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
            class="nameservicevue"
            v-if="data.currentTab.value === 'ownedtabpanel'"
          >
            <div class="alignment-container">
            <div class="btn-container">
              <button
                class="primary-btn register"
                @click="openRegistration">
                Register
              </button>
            </div>
            <div class="list-container">
              <ul class="box">
                <li>
                  <span class="title">
                    {{ data.freeRns.value.name }} (Free) : {{ data.freeRns.value.expires }}
                  </span>
                </li>
                <li v-for="(name, index) in boughtRnsNames" :key="index">
                  <span class="title">
                    {{ name }} : {{ rns.boughtRns.value[name].expires }}
                  </span>
                  <span class="btns">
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
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

          <div
            id="markettabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="market-tab"
            v-if="data.currentTab.value === 'markettabpanel'"
          >
            <div class="list-container">
              <ul class="box">
                <li v-for="(name, index) in forSaleRnsNames" :key="index">
                  <span class="title">
                    {{ name }} | Mine: {{ rns.forSaleRns.value[name].mine }}
                  </span>
                  <span class="btns">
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
                  </span>
                </li>
              </ul>
            </div>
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function addRecord(recordValues: IRnsRecordItem) {
  triggerLoadingEvent('TBD')
  const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function bidRns(rns: string, bid: string) {
  triggerLoadingEvent('Submitting Offer')
  const msg = props.activeStore.globalRns.makeBidMsg(rns, `${bid}ujkl`)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

async function delistRns (rns: string) {
  triggerLoadingEvent('Removing From Marketplace')
  const msg = props.activeStore.globalRns.makeDelistMsg(rns)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
    await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  await buildNames()
}

</script>

<style lang="scss">
[role="tablist"].nameservicevue {}
[role="tablist"].nameservicevue button {}
[role="tablist"].nameservicevue button h2 {}

<<<<<<< Updated upstream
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

=======
[role="tablist"].nameservicevue button[aria-selected="true"] {
    border-bottom: 2px solid var(--clr-white);
}

[role="tablist"].nameservicevue button:focus {
    box-shadow: none;
    outline: 2px solid var(--clr-white);
}

[role="tabpanel"]:focus,
[role="tabpanel"] .primary-btn:focus {
    box-shadow: none
}

[role="tabpanel"] .list-container {
    display: inline-block;
}
[role="tabpanel"] ul.box {
    padding: .5rem 1rem;
    border: 1px solid rgba(255, 255, 255, .2)
}

[role="tabpanel"] ul.box li {
    list-style-type: none;
    border-bottom: 1px solid rgba(255, 255, 255, .2);
    padding: .5rem 0;
    overflow: hidden;
}

[role="tabpanel"] ul.box li:last-of-type {
    border-color: #0000;
}

[role="tabpanel"] ul.box li .title,
[role="tabpanel"] ul.box li .btns {
    vertical-align: middle;
}

[role="tabpanel"] ul.box li .title {
    padding-top: calc(.5rem + 4px);
    display: inline-block;
}

[role="tabpanel"] ul.box li .btns {
    float: right;
    padding-left: 1rem;
}

[role="tabpanel"] .primary-btn {
    width: auto;
    border-radius: .25rem;
    border: 2px solid #0000;
    background: var(--clr-teal);
    color: var(--clr-white);
    padding: .5rem 1rem;
    display: inline-block;
    margin: 0;
}
[role="tabpanel"] .primary-btn + button {
    margin-left: .5rem;
}

[role="tabpanel"] .primary-btn:focus {
    border: 2px solid var(--clr-white)
}

.alignment-container {
    display: inline-block;
}
[role="tabpanel"] .primary-btn.register {
    margin: 1rem 1rem 0 0;
    float: right;
}
>>>>>>> Stashed changes
</style>
