<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />
    <div class="main-container">
      <main>
        <h1>Settings</h1>
        <h2>Coming Soon</h2>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[]
}

const data: IDataStore = {
  topBarElements: []
}
</script>

<style scoped lang="scss">

</style>
