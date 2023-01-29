<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
<!--    <template v-if="!props.activeStore.globalWallet.getRnsInitStatus()">-->
    <template v-if="true">
      <div class="main-container">
        <main>
          <h1>Retriever Name Service List</h1>
          <p>Initialize Service?</p>
<!--          <button @click="initRNS">Run</button>-->
          <button>Disabled</button>
        </main>
      </div>
    </template>

    <template v-else>
      <div class="main-container">
        <main>
          <h1>Retriever Name Service List</h1>
          <h2>All Owned RNS Addresses</h2>
          <ul>
            <li v-for="(name, index) in boughtRnsNames" :key="index">
              {{ name }} : {{ data.boughtRns[name].expires }}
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
          <h2>For Sale</h2>
          <ul>
            <li v-for="(rns, index) in forSaleRnsNames" :key="index">
              {{ rns }}
              <button
                class="primary-btn"
                @click="buyRns(rns)">
                Buy
              </button>
              <button
                class="primary-btn"
                @click="bidRns(rns, '444')">
                Bid
              </button>
            </li>
          </ul>
          <button
            class="primary-btn"
            @click="registerRns(dummyData)">
            Register
          </button>
        </main>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">

import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { computed, ref } from 'vue'
import type { Ref } from 'vue'
import type { IRnsForSaleHashMap, IRnsOwnedHashMap, IRnsRecordItem, IRnsRegistrationItem } from 'jackal.js/dist/interfaces'
import { sortReversed, sortStandard } from '@/helpers/util'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  boughtRns: IRnsOwnedHashMap,
  sortByAlpha: Ref<boolean>,
  placeholder: string[],
  forSaleRns: IRnsForSaleHashMap
}

const data: IDataStore = {
  boughtRns: await props.activeStore.getAllOwnedRnsNames(),
  sortByAlpha: ref(true),
  placeholder: ['a', 'b', 'c'],
  forSaleRns: await props.activeStore.getAllForSaleRnsNames()
}

const boughtRnsNames = computed(() => {
  const { free, ...bought } = data.boughtRns
  return (data.sortByAlpha.value) ? Object.keys(bought).sort(sortStandard) : Object.keys(bought).sort(sortReversed)
})
const forSaleRnsNames = computed(() => {
  const { free, ...bought } = data.boughtRns
  return (data.sortByAlpha.value) ? Object.keys(bought).sort(sortStandard) : Object.keys(bought).sort(sortReversed)
})


const dummyData: IRnsRegistrationItem = {
  nameToRegister: `${Date.now()}.jkl`,
  yearsToRegister: 3,
  data: "{}"
}

async function initRNS () {
  const msg = props.activeStore.globalRns.makeRnsInitMsg()
  await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg])
  props.activeStore.setPrimaryRns((await props.activeStore.getAllOwnedRnsNames())[0])
  props.activeStore.globalWallet.setRnsInitStatus(true)
}

// async functions relating to rnsHandler in jackal.js

async function acceptBid(rns: string, from: string) {
  const msg = props.activeStore.globalRns.makeAcceptBidMsg(rns, from)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function addRecord(recordValues: IRnsRecordItem) {
  const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function bidRns(rns: string, bid: string) {
  const msg = props.activeStore.globalRns.makeBidMsg(rns, `${bid}ujkl`)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function buyRns (rns: string) {
  console.log('buyRns')
  console.dir(rns)
  // const msg = props.activeStore.globalRns.makeBuyMsg(`${rns}.jkl`)
  const msg = props.activeStore.globalRns.makeBuyMsg(rns)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function cancelBidRns(rns: string) {
  const msg = props.activeStore.globalRns.makeCancelBidMsg(rns)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function delistRns (rns: string) {
  const msg = props.activeStore.globalRns.makeDelistMsg(rns)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))

  // data.forSale.value = data.forSale.value.filter((entry) => entry !== rns)
}

async function deleteRecord(rns: string) {
  const msg = props.activeStore.globalRns.makeDelRecordMsg(rns)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function listRns (rns: string) {
  const price = prompt('Enter Sell Price') as string || ''
  if (!price) {
    console.warn('RNS Listing Cancelled')
    return
  }

  const msg = props.activeStore.globalRns.makeListMsg(rns, `${price}ujkl`)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
  // TODO make add conditional to success
  // data.forSale.value.push(rns)
}

async function registerRns (registrationValues: IRnsRegistrationItem) {
  const msg = props.activeStore.globalRns.makeNewRegistrationMsg(registrationValues)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function transferRns(rns: string, receiver: string) {
  const msg = props.activeStore.globalRns.makeTransferMsg(rns, receiver)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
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
