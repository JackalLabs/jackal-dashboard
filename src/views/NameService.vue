<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container">
      <main>
        <h1>Retriever Name Service List</h1>
        <ul>
          <li v-for="(rns, index) in data.existingNames" :key="index">
            {{ rns }}
            <button
              class="primary-btn"
              @click="listRns(rns, '123')">
              List
            </button>
            <button
              class="primary-btn"
              @click="delistRns(rns)">
              Unlist
            </button>
          </li>
        </ul>
        <h1>For Sale</h1>
        <ul>
          <li v-for="(rns, index) in data.forSale.value" :key="index">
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
  </div>
</template>

<script setup lang="ts">

import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { onBeforeMount, ref } from 'vue'
import type { Ref } from 'vue'
import type { IRnsRecordItem, IRnsRegistrationItem } from 'jackal.js/dist/interfaces';

const props = defineProps<{ activeStore: IPseudovuex }>()

onBeforeMount(async () => {
  if (!props.activeStore.globalWallet.getRnsInitStatus()) {
    const msg = props.activeStore.globalRns.makeRnsInitMsg()
    await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg])
    props.activeStore.setPrimaryRns((await props.activeStore.getAllOwnedRnsNames())[0])
    props.activeStore.globalWallet.setRnsInitStatus(true)
  }
})

interface IDataStore {
  existingNames: string[],
  placeholder: string[],
  forSale: Ref<string[]>
}

const data: IDataStore = {
  existingNames: await props.activeStore.getAllOwnedRnsNames(),
  placeholder: ['a', 'b', 'c'],
  forSale: ref(await props.activeStore.getAllForSaleRnsNames())
}

const dummyData: IRnsRegistrationItem = {
  nameToRegister: `${Date.now()}.jkl`,
  yearsToRegister: 3,
  data: "{}"
}

// async functions relating to rnsHandler in jackal.js

async function acceptBid(rns: string, from: string) {
  const msg = props.activeStore.globalRns.makeAcceptBidMsg(`${rns}.jkl`, from)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function addRecord(recordValues: IRnsRecordItem) {
  const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function bidRns(rns: string, bid: string) {
  const msg = props.activeStore.globalRns.makeBidMsg(`${rns}.jkl`, `${bid}ujkl`)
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
  const msg = props.activeStore.globalRns.makeCancelBidMsg(`${rns}.jkl`)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function delistRns (rns: string) {
  const msg = props.activeStore.globalRns.makeDelistMsg(`${rns}.jkl`)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))

  data.forSale.value = data.forSale.value.filter((entry) => entry !== rns)
}

async function deleteRecord(rns: string) {
  const msg = props.activeStore.globalRns.makeDelRecordMsg(`${rns}.jkl`)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function listRns (rns: string, price: string) {
  const msg = props.activeStore.globalRns.makeListMsg(`${rns}.jkl`, `${price}ujkl`)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))

  data.forSale.value.push(rns)
}

async function registerRns (registrationValues: IRnsRegistrationItem) {
  const msg = props.activeStore.globalRns.makeNewRegistrationMsg(registrationValues)
  console.dir(await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

async function transferRns(rns: string, receiver: string) {
  const msg = props.activeStore.globalRns.makeTransferMsg(`${rns}.jkl`, receiver)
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
