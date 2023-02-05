<template>
  <div class="box">
    <h2 class="option-name">{{ option.label }}</h2>
    <p class="description">{{ option.description }}</p>
   
    <div class="group">
    <ul>
      <li>
        <span class="storage">{{ option.storageAmount }} {{ option.storageDenom }}</span>
      </li>
      <li>
        <span class="price-tag">
          {{ (option.price) ? `${monthCount} ${option.priceDenom}` : 'FREE' }}
        </span>
      </li>
<!--      <li>-->
<!--        <ul>-->
<!--          <li class="feature" v-for="(feature, index) in option.features" :key="index" >-->
<!--            <span>{{ feature }}</span>-->
<!--          </li>-->
<!--        </ul>-->
<!--      </li>-->
    </ul>
    <button class="cta"
          :disabled="option.price === 0"
          @click="purchase">Select</button>
        </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IStoragePricingOption } from '@/helpers/listOptions'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'

const props = defineProps<{
  activeStore: IPseudovuex,
  annual: boolean,
  option: IStoragePricingOption
}>()

interface IDataStore {
  topBarElements: string[]
}

const data: IDataStore = {
  topBarElements: [
    'storagePricing'
  ]
}

const monthCount = computed(() => {
  return (props.annual) ? 12 : 1
})

async function purchase () {
  triggerLoadingEvent('Purchasing Space')
  const wasSuccessful = await props.activeStore.purchaseStorage(
    monthCount.value,
    props.option.storageAmount
  )
    .catch(err => {
      console.warn(err)
      triggerLoadingEvent()
      return false
    })
  triggerLoadingEvent()
  if (wasSuccessful) {
    triggerAlertsEvent('Storage Successfully Purchased', false)
  } else {
    triggerAlertsEvent('Storage Purchase Failed', true)
  }
}
</script>

<style lang="scss"></style>
