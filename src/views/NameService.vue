<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container">
      <main>
        <h1>Retriever Name Service List</h1>
        <ul>
          <li v-for="(rns, index) in data.existingNames" :key="index">{{ rns }}</li>
        </ul>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { onBeforeMount, onMounted } from 'vue'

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
  existingNames: string[]
}

const data: IDataStore = {
  existingNames: await props.activeStore.getAllOwnedRnsNames()
}

function listRns () {
  const msg = props.activeStore.globalRns.makeListMsg('test', '1ujkl')
  console.dir(props.activeStore.globalWallet.getProtoHandler().broadcaster([msg]))
}
</script>

<style lang="scss"></style>
