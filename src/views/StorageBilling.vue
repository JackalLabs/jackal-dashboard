<template>
  <div class="pricing-container" >
    <div class="month-yearly">
      <div class="toggle-btn">
        <p>  </p>
        <p>Monthly</p>
        <label class="switch">
        <input
          type="checkbox"
          ref="billedAnnually"
          @click="toggleAnnual"
          checked
        />
        <span class="slider round"></span>
        </label>
        <p>Annually</p>
      </div>
      <div class="r-align">
        <div class="token">
          <img class="token-icon" src="@/assets/tokens/jkl_token_icon.png" />
          <div class="token-info">
            <p>Jackal</p>
            <p class="grey-text">{{ data.jklBalance.value }} JKL</p>
          </div>
        </div>
        <div id="app-wallet" class="wallet">
          <WalletIcon />
          <p class="grey-text">{{ props.activeStore.getPrimaryRns() }}</p>
        </div>
      </div>
    </div>
    <div class="price-options">
      <StoragePricingModule
        v-for="(option, index) in storagePricingOptions"
        :key="index"
        :option="option"
        :duration="data.billedAnnually.value"
        @pick="purchaseStorage"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import StoragePricingModule from '@/components/StoragePricingModule.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

import { storagePricingOptions } from '@/helpers/listOptions'
import { ref } from 'vue'
import type { Ref } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()
const emit = defineEmits(['alerts'])

interface IDataStore {
  jklBalance: Ref<string>,
  billedAnnually: Ref<boolean>
}

const data: IDataStore = {
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  billedAnnually: ref(true)
}

function toggleAnnual () {
  data.billedAnnually.value = !data.billedAnnually.value
}
async function purchaseStorage(bytes : number) {
  console.log('bytes')
  console.log(bytes)
  const wasSuccessful = await props.activeStore.purchaseStorage((data.billedAnnually) ? 12 : 1, bytes)
  if (wasSuccessful) {
    triggerNotification('Storage Successfully Purchased', false)
  } else {
    triggerNotification('Storage Purchase Failed', true)
  }
  data.jklBalance.value = await props.activeStore.getJackalBalance()
}
function triggerNotification (message: string, error: boolean) {
  emit('alerts', { message, error })
}
</script>

<style scoped lang="scss">
.pricing-container {
  background:var(--app-background-color);;
  width: 100%;
  max-height: 100vh;
  padding-right: 20px;
  box-sizing: border-box;
}
.price-options {
  display: flex;
  flex-flow: row;
  justify-content: space-evenly;
  width: 100%;
}

.pricing-content {
  background:var(--app-background-color);;
  width: calc(100vw - 298px);
  padding: 0 20px;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-evenly;
  // grid-template-columns: repeat(1, 1fr);
  overflow-y: scroll;
  height: 100%;
}

.option-column {
  min-height: 500px;
  padding: 0rem 1rem;
  // border: 1px solid #cdcdcd6b;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 220px;
  height: fit-content;
}

.option-name {
  border: 1px solid var(--governance-staking-text-color);;
  padding: 3px 15px;
  border-radius: 12px;
}

.storage {
  margin-bottom: -15px;
}

.disclaimer{
  color: var(--governance-staking-text-color);
  // margin-top: -12px;
  font-size: 12px;
  min-height: 20px;
}

.description{
 font-size: 15px;
}

.cta {
  background: #078286;
  width: 80%;
  padding: 10px 20px;
  border-radius: 7px;
  text-align: center;
  margin: 1rem 0;
  cursor: pointer;
}

.basic-cta {
  background: var(--app-background-color);;
  border: 1px solid #078286

}

// Toggle Btn
.month-yearly{
  background:var(--app-background-color);;
   width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  // margin-top: 3rem;
  // border: 1px solid #cdcdcd6b;
  border-bottom: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.toggle-btn {
  display:flex;
  align-items: center;
  gap: 12px;
}

.close-btn {
  margin-top: -30px;
  margin-right: 9px;
  font-weight: 800;
  font-size: 20px;
  cursor: pointer;
}
.wallet {
  // background: #040D21;
  // border: 2px solid #19202E; both in App.vue for lightmode toggle
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 1rem;
}
.wallet-icon{
  margin-right: 1rem;
  display: flex;
  align-items: center;
}
.balances {
  padding: 1rem 2rem;
}

.token{
  display: flex;
  align-items: center;
  padding-right: 25px;
}
.token-icon{
  max-width: 30px;
  max-height: 30px;
  margin-right: 1rem;
}
.token-info{
  line-height: 10px;
}

.r-align {
  display: flex;
  flex-direction: row;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 23px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: .4s;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 15px;
  width: 15px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
}

input:checked + .slider {
  background-color: #078286;
}

input:focus + .slider {
  box-shadow: 0 0 1px #078286;
}

input:checked + .slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}
.slider.round {
  border-radius: 25px;
}
.slider.round:before {
  border-radius: 50%;
}

.disabled {
  cursor: default;
}

</style>
