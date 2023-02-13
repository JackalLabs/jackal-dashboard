<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />
      <div class="main-container">
        <main>
          <h1>Billing</h1>
          <div class="pricing-container" >
   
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

.pricing-container .tiles > * {
    flex: 1 1 20%;
    position: relative;
    padding-bottom: 10rem; /* saves room for size/ price/ and cta */
}
.pricing-container .tiles h2 {
    letter-spacing: 3px;
    text-align: center;
    position: relative;
}

.pricing-container .tiles h2::after {
    content: "";
    display: block;
    width: 100%;
    margin: .5rem auto 0;
    border-top: 1px solid #008A8A;
}
.pricing-container h2 + p {margin-top:0;}
.pricing-container .tiles li {line-height:2;}

.pricing-container .group {
    position: absolute;
    bottom: 1rem;
    left: 1rem;
    width: calc(100% - 2rem);
}
.pricing-container .cta {background:none;}

[curr-mode="light"] .cta {color:var(--clr-teal);}

.pricing-container .box:nth-of-type(4) .cta {background: #008A8A; color: var(--clr-white)}

</style>
