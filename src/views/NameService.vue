<template>
  <div class="name-service">
    <div class="topbar">
      <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    </div>
    <div class="column main-col">
      <div class="row main-row">
        <div class="main-div">
          <div class="ul-container">
            <div class="main-header">
              Retriever Name Service List
            </div>
            <ul>
              <li v-for="(rns, index) in data.existingNames" :key="index">{{ rns }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { onMounted } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

onMounted(async () => {
  if (!props.activeStore.globalWallet.rnsInitComplete) {
    const msg = props.activeStore.globalRns.makeFreeRnsMsg()
    await props.activeStore.globalWallet.getProtoHandler().broadcaster([msg])
    props.activeStore.setPrimaryRns(await props.activeStore.getAllOwnedRnsNames())
  }
})

interface IDataStore {
  existingNames: string[]
}

const data: IDataStore = {
  existingNames: await props.activeStore.getAllOwnedRnsNames()
}
</script>

<style scoped lang="scss">
  .column {
    display: flex;
    flex-direction: column;
  }
  .main-col {
    height: 100%;
    width: 100%;
    justify-content: center;
  }
  .row {
    display: flex;
    flex-direction: row;
  }
  .main-row {
    width: 100%;
    justify-content: center;
  }
  .main-div {
    background-color: #0B152C;
    width: 40em;
    height: 20em;
    border-radius: 0.5em;
    padding: 1em;
    display: flex;
    flex-direction: column;
  }
  .ul-container {
    overflow: auto;
  }
  .main-header {
    font-size: 2em;
    color: white;
  }
</style>
