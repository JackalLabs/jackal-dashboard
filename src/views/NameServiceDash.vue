<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <template v-if="!props.activeStore.globalWallet.getRnsInitStatus()">
      <div class="main-container">
        <main>
          <h1>Retriever Name Service</h1>
          <p>Initialize Service?</p>
          <button
            class="primary-btn"
            @click="initRNS"
          >
            Run
          </button>
        </main>
      </div>
    </template>

    <template v-if="props.activeStore.globalWallet.getRnsInitStatus() && data.bootDone.value">
      <div class="main-container tabs">
        <main>
          <h1 id="tablabel">Retriever Name Service HEHE</h1>
          <div role="tablist" aria-labelledby="tablabel" class="automatic">
            <button
              id="owned-tab"
              class="primary-btn"
              type="button"
              role="tab"
              aria-selected="true"
              aria-controls="ownedtabpanel"
              @click="changeActiveTab($event.currentTarget)"
            >
              <h2>Owned RNS Addresses</h2>
            </button>
            <button
              id="market-tab"
              class="primary-btn"
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="markettabpanel"
              tabindex="-1"
              @click="changeActiveTab($event.currentTarget)"
            >
              <span class="icon" aria-hidden="true">
                <component :is="miscSvgList.market" />
              </span>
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
            <table class="files-table">
              <thead>
                <tr>
                  <th scop="col" aria-sort="ascending">
  <!--                  Blank space for offers icon-->
                  </th>
                  <th scop="col">
                    <button type="button">
                      RNS Address
                    </button>
                  </th>
                  <th scop="col">
                    <button type="button">
                      Estimated Expiration
                    </button>
                  </th>
                  <th scop="col">
<!--                  Blank space for... something-->
                  </th>
                  <th scop="col">
                    Options
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-if="data.freeRns.value"
                >
                  <RnsOwnedLineItem
                    :activeStore="props.activeStore"
                    :listed="false"
                    :meta="data.freeRns.value"
                    :build="buildNames"
                  />
                </tr>
                <tr
                  v-for="(name, index) in boughtRnsNames"
                  :key="index"
                >
                  <RnsOwnedLineItem
                    :activeStore="props.activeStore"
                    :listed="!!rns.forSaleRns.value[`${name}.jkl`]"
                    :meta="rns.boughtRns.value[name]"
                    :build="buildNames"
                  />
                </tr>
              </tbody>
            </table>
          </div>

          <div
            id="markettabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="market-tab"
            v-if="data.currentTab.value === 'markettabpanel'"
          >
            <table class="files-table">
              <thead>
              <tr>
                <th scop="col" aria-sort="ascending">
<!--                  Blank space for owned icon-->
                </th>
                <th scop="col">
                  <button type="button">
                    RNS Address
                  </button>
                </th>
                <th scop="col">
                  <button type="button">
                    List Price
                  </button>
                </th>
                <th scop="col">
<!--                  Purchase Button-->
                </th>
                <th scop="col">
                  Actions
                </th>
              </tr>
              </thead>
              <tbody>
              <tr
                v-for="(name, index) in forSaleRnsNames"
                :key="index"
              >
                <RnsMarketLineItem
                  :activeStore="props.activeStore"
                  :meta="rns.forSaleRns.value[name]"
                  :build="buildNames"
                />
              </tr>
              </tbody>
            </table>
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
  IRnsRegistrationItem
} from 'jackal.js/dist/interfaces'
import { sortReversed, sortStandard, toggleAriaSelected } from '@/helpers/util'
import { miscSvgList } from '@/helpers/globals'
import { hateDatabase } from '@/helpers/hateDatabase'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import RnsOwnedLineItem from '@/components/rnsOwnedLineItem.vue'
import RnsMarketLineItem from '@/components/rnsMarketLineItem.vue'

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
  currentTabParentId: Ref<string>,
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
  currentTabParentId: ref('owned-tab'),
  bootDone: ref(false),
  purchasing: ref(false)
}

function normalizer (word : string) : string {
  const charVariationMap: { [key: string]: string } = {
    "4": "A",
    "@": "A",
    "8": "B",
    "3": "E",
    "6": "G",
    "9": "G",
    "1": "I",
    "0": "O",
    "5": "S",
    "2": "Z",
  };

  let normalizedWord = ""

  for (const char of word) {
    if (!!charVariationMap[char]) {
        normalizedWord += charVariationMap[char]
    }
    else {
        normalizedWord += char.toUpperCase()
    }
  }
  return normalizedWord
}

// console.log('Sangjit')
// console.log('A ', filterRNS('nigga'))
// console.log('B ', filterRNS('i love niggas'))
// console.log('C ', filterRNS('#niggaforlife'))
// console.log('D ', filterRNS('Fuck N1ggas'))

// CORS must be allowed
function filterRNS (rns: string) {
  const normalizedRNS = normalizer(rns)

  for (const index in hateDatabase) {
    if (normalizedRNS.includes(hateDatabase[index].toUpperCase())) {
      console.log(`The following RNS contains hate elements: ${rns}`)
      console.log(`Trigger of ${rns}: ${hateDatabase[index]}`) // too be deleted
      return null
    }
  }

  return rns
}

const boughtRnsNames = computed(() => {
  const { free, ...bought } = rns.boughtRns.value
  const boughtKeys = Object.keys(bought)
  return (data.sortByAlpha.value) ? boughtKeys.sort(sortStandard) : boughtKeys.sort(sortReversed)
})
const forSaleRnsNames = computed(() => {
  const forSaleKeys = Object.keys(rns.forSaleRns.value).filter(
    key => filterRNS(key) != null
  )
  
  return (data.sortByAlpha.value) ? forSaleKeys.sort(sortStandard) : forSaleKeys.sort(sortReversed)
})

function openRegistration () {
  data.purchasing.value = true
}

async function initRNS () {
  const msg = props.activeStore.globalRns.makeRnsInitMsg()
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg],{})
  await bootRNS()
  props.activeStore.globalWallet.setRnsInitStatus(true)
}
async function bootRNS () {
  await buildNames()
  data.freeRns.value = rns.boughtRns.value.free
  props.activeStore.setPrimaryRns(data.freeRns.value?.name)
  data.bootDone.value = true
}

async function buildNames () {
  rns.boughtRns.value = await props.activeStore.getAllOwnedRnsNames()
  rns.forSaleRns.value = await props.activeStore.getAllForSaleRnsNames()
}

function changeActiveTab (target: any): void {
  if (data.currentTabParentId.value === target.id) {
    // do nothing
  } else {
    toggleAriaSelected(document.getElementById(data.currentTabParentId.value) as HTMLElement)
    toggleAriaSelected(target as HTMLElement)
    data.currentTab.value = target.getAttribute('aria-controls')
    data.currentTabParentId.value = target.id
  }
}

async function registerRns (regBundle: IRnsRegistrationItem) {
  // if (await props.activeStore.globalRns.findMatchingAddress(regBundle?.nameToRegister || 'jackal')) {
  //   alert('Name Already Registered!')
  //   return
  // }
  data.purchasing.value = false
  if (!regBundle) {
    triggerAlertsEvent('RNS Registration Cancelled', true)
    return
  } else if (!regBundle.data || !regBundle.nameToRegister || !regBundle.yearsToRegister) {
    triggerAlertsEvent('RNS Registration Incomplete, Aborting...', true)
    return
  } else {
    if (await props.activeStore.globalRns.findMatchingAddress(regBundle.nameToRegister)) {
      alert('Name Already Registered!')
      return
    }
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

onMounted(() => {
  while (!props.activeStore) {
    continue
  }
  if (props.activeStore.globalWallet.getRnsInitStatus()) {
    bootRNS()
  }
})
</script>

<style lang="scss">
td {position:relative;}
[role="tablist"] > button,
[role="tablist"] > button > *  {display:inline-block; width:auto; vertical-align: middle;}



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
