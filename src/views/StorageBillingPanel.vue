<template>
  <div class="template-container">
    <TopInfoBar
      :activeStore="props.activeStore"
      :components="data.topBarElements"
    />

    <div class="main-container">
      <main>
        <h1>Billing</h1>
        <h2>
          Current Storage:
          {{ formatFileSize(props.activeStore.usage.spaceAvailable / 3) }}
        </h2>
        <button class="renew" type="button" @click="renewPlan">Renew</button>
        <div class="pricing-container">
          <div class="price-options tiles">
            <StoragePricingTile
              v-for="(option, index) in storagePricingOptions"
              :key="index"
              :activeStore="props.activeStore"
              :annual="props.activeStore.getStorageBilling()"
              :option="option"
            />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import StoragePricingTile from '@/components/Tiles/StoragePricingTile.vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import { storagePricingOptions } from '@/helpers/listOptions'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type { Ref } from 'vue'
  import { onMounted, ref } from 'vue'
  import { isOfflineDirectSigner } from '@cosmjs/proto-signing'
  import { formatFileSize } from '@/helpers/util'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    topBarElements: string[]
  }

  const data: IDataStore = {
    topBarElements: ['storagePricing']
  }

  async function renewPlan() {
    if (!props.activeStore.globalFileIo) {
      const errMsg = 'Wallet must be connected first!'
      triggerAlertsEvent(errMsg, true)
      throw new Error(errMsg)
    }
    triggerLoadingEvent('Renewing Storage Plan')
    const modifier = 3000000000000
    await props.activeStore
      .purchaseStorage(
        props.activeStore.getStorageBilling() ? 12 : 1,
        props.activeStore.usage.spaceAvailable / modifier
      )
      .catch((err) => {
        console.warn(err)
        triggerAlertsEvent(err, true)
        triggerLoadingEvent()
        return false
      })
    triggerLoadingEvent()
  }

  onMounted(async () => {
    while (!props.activeStore) {
      /** continue */
    }
    await props.activeStore.setUsage()
  })
</script>

<style lang="scss"></style>
