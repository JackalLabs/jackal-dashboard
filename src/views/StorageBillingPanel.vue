<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />

    <template v-if="data.isLedger.value">
      We apologize, Ledger is not supported for storage at this time.
    </template>

    <template v-else>
      <div class="main-container">
        <main>
          <h1>Billing</h1>
          <h2>Current Storage: {{ formatFileSize(props.activeStore.usage.spaceAvailable / 3) }}</h2>
          <button @click="renewPlan" type="button" class="renew">Renew</button>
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
    </template>
  </div>
</template>

<script setup lang="ts">
import StoragePricingTile from '@/components/Tiles/StoragePricingTile.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import { storagePricingOptions } from '@/helpers/listOptions'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import { isOfflineDirectSigner } from '@cosmjs/proto-signing'
import { formatFileSize } from '@/helpers/util'
import { triggerLoadingEvent } from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[],
  isLedger: Ref<boolean>
}

const data: IDataStore = {
  topBarElements: [
    'storagePricing'
  ],
  isLedger: ref(false)
}

async function renewPlan () {
  triggerLoadingEvent("Renewing Storage Plan")
  const modifier = 3000000000000
  await props.activeStore
    .purchaseStorage(
      props.activeStore.getStorageBilling() ? 12 : 1,
      props.activeStore.usage.spaceAvailable / modifier)
    .catch((err) => {
      console.warn(err)
      triggerLoadingEvent()
      return false
    })
  triggerLoadingEvent()
}

onMounted(async () => {
  while (!props.activeStore) {
    continue
  }
  await props.activeStore.setUsage()
  if (!isOfflineDirectSigner(props.activeStore.globalWallet.getSigner())) {
    data.isLedger.value = true
  }
})
</script>

<style lang="scss">
.app-container h1,
.app-container h2 {padding-left:.25em;}
input + .slider.round {outline:2px solid #0000;}

input:focus + .slider.round {outline:2px solid var(--clr-white) !important;}

[curr-mode="light"] input + .slider.round  {opacity:.5}
[curr-mode="light"] input:focus + .slider.round {outline:2px solid var(--clr-app-bg) !important; opacity:1;}

.pricing-container .price-options.tiles .box > h2 + p + .group ul li {}
.price-options.tiles>.box {
  flex: 1 1 20%;
  position: relative;
  border: none;
  text-align: left;
  padding:1em;
  /* saves room for size/ price/ and cta */
  padding-bottom: 8em;
}


.pricing-container .tiles h2 {
  letter-spacing: 3px;
  text-align: center;
  position: relative;
  border-bottom: 1px solid var(--clr-nav-curr-bg);
  margin: 1em auto;
}

.pricing-container p {}

.pricing-container ul {
  padding: 0 0 0 1em;
  text-align:center;
  list-style-type:none;
}

.pricing-container .tiles li {
  line-height: 1.5;
  // list-style-type: none;
  // display: inline-block;
  width: auto;
  text-align:left;
}

.pricing-container .tiles li+li {
  // margin-left: 1em;
  // padding-left: 1em;
  // border-left: 1px solid var(--clr-blue-cadet)
}

.pricing-container .group {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  width: calc(100% - 2rem);
}

.pricing-container .cta {
  background: none;
  outline:2px solid #0000;
}
.pricing-container .cta:focus {
  box-shadow:none;
  outline:2px solid var(--clr-white);
}

[curr-mode="light"] .pricing-container .cta {
  color: var(--clr-teal);
}
[curr-mode="light"] .pricing-container .cta:focus {
  outline:2px solid var(--clr-app-bg);
}

.pricing-container .box:nth-of-type(4) .cta {
  background: #008A8A;
  color: var(--clr-white)
}

button.renew {
  padding:.25rem .75em;
  border:1px solid var(--clr-blue-tiffany);
  float:right;
  border-radius:.15em;
  position: relative;
  top:-3em;
  right:1.5rem;
  transition:.3s ease;
}

button.renew:focus,
button.renew:hover {background:var(--clr-blue-tiffany)}

</style>
