<template>
  <div class="pricing-container" >
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />
    <ul class="price-options">
      <StoragePricingTile
        v-for="(option, index) in storagePricingOptions"
        :key="index"
        :activeStore="props.activeStore"
        :annual="props.activeStore.getStorageBilling()"
        :option="option"
      />
    </ul>
  </div>
</template>

<script setup lang="ts">
import StoragePricingTile from '@/components/StoragePricingTile.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import { storagePricingOptions } from '@/helpers/listOptions'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[]
}

const data: IDataStore = {
  topBarElements: [
    'storagePricing'
  ]
}
</script>

<style lang="scss">

</style>
