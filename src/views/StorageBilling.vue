<template>
  <div class="pricing-container" >
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />
    <ul class="price-options">
      <StoragePricingModule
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
import StoragePricingModule from '@/components/StoragePricingModule.vue'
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
//.pricing-container {
//  background:var(--app-background-color);;
//  width: 100%;
//  max-height: 100vh;
//  padding-right: 20px;
//  box-sizing: border-box;
//}
//.price-options {
//  display: flex;
//  flex-flow: row;
//  justify-content: space-evenly;
//  width: 100%;
//}
//
//.pricing-content {
//  background:var(--app-background-color);;
//  width: calc(100vw - 298px);
//  padding: 0 20px;
//  margin: 0 auto;
//  display: flex;
//  flex-direction: row;
//  flex-wrap: wrap;
//  justify-content: space-evenly;
//  // grid-template-columns: repeat(1, 1fr);
//  overflow-y: scroll;
//  height: 100%;
//}
//
//.option-column {
//  min-height: 500px;
//  padding: 0rem 1rem;
//  // border: 1px solid #cdcdcd6b;
//  display: flex;
//  flex-direction: column;
//  align-items: center;
//  max-width: 220px;
//  height: fit-content;
//}
//
//.option-name {
//  border: 1px solid var(--governance-staking-text-color);;
//  padding: 3px 15px;
//  border-radius: 12px;
//}
//
//.storage {
//  margin-bottom: -15px;
//}
//
//.disclaimer{
//  color: var(--governance-staking-text-color);
//  // margin-top: -12px;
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
//  background: var(--app-background-color);;
//  border: 1px solid #078286
//
//}
//
//// Toggle Btn
//.month-yearly{
//  background:var(--app-background-color);;
//   width: 100%;
//  max-width: 1400px;
//  margin: 0 auto;
//  // margin-top: 3rem;
//  // border: 1px solid #cdcdcd6b;
//  border-bottom: none;
//  display: flex;
//  align-items: center;
//  justify-content: space-between;
//}
//
//.close-btn {
//  margin-top: -30px;
//  margin-right: 9px;
//  font-weight: 800;
//  font-size: 20px;
//  cursor: pointer;
//}
//.wallet {
//  // background: #040D21;
//  // border: 2px solid #19202E; both in App.vue for lightmode toggle
//  border-radius: 16px;
//  display: flex;
//  align-items: center;
//  padding: 0 1rem;
//}
//.wallet-icon{
//  margin-right: 1rem;
//  display: flex;
//  align-items: center;
//}
//.balances {
//  padding: 1rem 2rem;
//}
//
//.token{
//  display: flex;
//  align-items: center;
//  padding-right: 25px;
//}
//.token-icon{
//  max-width: 30px;
//  max-height: 30px;
//  margin-right: 1rem;
//}
//.token-info{
//  line-height: 10px;
//}
//
//.r-align {
//  display: flex;
//  flex-direction: row;
//}
//
//.disabled {
//  cursor: default;
//}

</style>
