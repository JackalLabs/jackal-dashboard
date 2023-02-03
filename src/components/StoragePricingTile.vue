<template>
  <li class="option-column tile">
    <ul>
      <li>
        <h2 class="option-name">{{ option.label }}</h2>
      </li>
      <li>
        <h3 class="storage">{{ option.storageAmount }} {{ option.storageDenom }}</h3>
      </li>
      <li>
        <p class="price-tag">
          {{ (option.price) ? `${monthCount} ${option.priceDenom}` : 'FREE' }}
        </p>
      </li>
      <li>
        <p class="description">{{ option.description }}</p>
      </li>
<!--      <li>-->
<!--        <ul>-->
<!--          <li class="feature" v-for="(feature, index) in option.features" :key="index" >-->
<!--            <span>{{ feature }}</span>-->
<!--          </li>-->
<!--        </ul>-->
<!--      </li>-->
      <li>
        <button
          :disabled="option.price === 0"
          @click="purchase">Select</button>
      </li>
    </ul>
  </li>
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

<style lang="scss">
//.pricing-container {
//  top: 0;
//  left: 0;
//  position:absolute;
//  background:#040d21d1;
//  width:100vw;
//  height: 100vw;
//  z-index: 30;
//}
//
//.pricing-content {
//  background:#040D21;
//  width: 90vw;
//  max-width: 1400px;
//  margin: 0 auto;
//  display: grid;
//  grid-template-columns: repeat(4, 1fr);
//}
//
//.pricing-content:last-child{
//  border-right: 1px solid #cdcdcd6b;
//}
//.option-column {
//  min-height: 500px;
//  padding: 2rem;
//  border: 1px solid #cdcdcd6b;
//  border-right: none;
//  display: flex;
//  flex-direction: column;
//  align-items: center;
//}
//
//.option-name {
//  border: 1px solid white;
//  padding: 3px 15px;
//  border-radius: 12px;
//}
//
//.storage {
//  margin-bottom: -15px;
//}
//
//.disclaimer{
//  color: #f7f7f763;
//  margin-top: -12px;
//  font-size: 12px;
//  min-height: 20px;
//}
//
//.description{
// font-size: 15px;
//}
//
//.cta {
//  background: #078286;
//  width: 80%;
//  padding: 10px 20px;
//  border-radius: 7px;
//  text-align: center;
//  margin: 1rem 0;
//  cursor: pointer;
//}
//
//.basic-cta {
//  background: #040D21;
//  border: 1px solid #078286
//
//}
//
//// Toggle Btn
//.month-yearly{
//  background:#040D21;
//  width: 90vw;
//  max-width: 1400px;
//  margin: 0 auto;
//  margin-top: 3rem;
//  border: 1px solid #cdcdcd6b;
//  border-bottom: none;
//  display: flex;
//  align-items: center;
//  justify-content: space-between;
//}
//
//.toggle-btn {
//  display:flex;
//  align-items: center;
//  gap: 12px;
//}
//
//.close-btn {
//  margin-top: -30px;
//  margin-right: 9px;
//  font-weight: 800;
//  font-size: 20px;
//  cursor: pointer;
//}
//
//.switch {
//  position: relative;
//  display: inline-block;
//  width: 50px;
//  height: 23px;
//}
//
//.switch input {
//  opacity: 0;
//  width: 0;
//  height: 0;
//}
//
//.slider {
//  position: absolute;
//  cursor: pointer;
//  top: 0;
//  left: 0;
//  right: 0;
//  bottom: 0;
//  background-color: #ccc;
//  -webkit-transition: .4s;
//  transition: .4s;
//}
//
//.slider:before {
//  position: absolute;
//  content: "";
//  height: 15px;
//  width: 15px;
//  left: 4px;
//  bottom: 4px;
//  background-color: white;
//  -webkit-transition: .4s;
//  transition: .4s;
//}
//
//input:checked + .slider {
//  background-color: #078286;
//}
//
//input:focus + .slider {
//  box-shadow: 0 0 1px #078286;
//}
//
//input:checked + .slider:before {
//  -webkit-transform: translateX(26px);
//  -ms-transform: translateX(26px);
//  transform: translateX(26px);
//}
//.slider.round {
//  border-radius: 25px;
//}
//.slider.round:before {
//  border-radius: 50%;
//}

</style>
