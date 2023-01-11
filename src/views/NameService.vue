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
              @click="unlistRns(rns)">
              Unlist
            </button>
          </li>
        </ul>
        <h1>For Sale</h1>
        <ul>
          <li v-for="(rns, index) in Object.keys(data.forSale.value)" :key="index">
            {{ rns }} : {{ data.forSale.value[rns] }} JKL
            <button 
              class="primary-btn"
              @click="buyRns(rns)">
              Buy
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
  forSale: Ref<{ [key: string] : string }>
}

interface IRnsRegistrationItem {
  nameToRegister: string,
  yearsToRegister: number,
  data: string
}

const data: IDataStore = {
  existingNames: await props.activeStore.getAllOwnedRnsNames(),
  placeholder: ['a', 'b', 'c'],
  forSale: ref({})
}

const dummyData: IRnsRegistrationItem = {
  nameToRegister: `${Date.now()}.jkl`,
  yearsToRegister: 3,
  data: "{}"
}

function listRns (rns: string, price: string) {
  const msg = props.activeStore.globalRns.makeListMsg(`${rns}.jkl`, `${price}ujkl`)
  console.dir(props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))

  data.forSale.value[rns] = price
}

function unlistRns (rns: string) {
  const msg = props.activeStore.globalRns.makeDelistMsg(`${rns}.jkl`)
  console.dir(props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))

  delete data.forSale.value[rns]
}

function buyRns (rns: string) {
  const msg = props.activeStore.globalRns.makeBuyMsg(rns)
  console.dir(props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}

function registerRns (registrationValues: IRnsRegistrationItem) {
  const msg = props.activeStore.globalRns.makeNewRegistrationMsg(registrationValues)
  console.dir(props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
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
