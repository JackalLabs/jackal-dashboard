<template>
  <div class="box">
    <h2 class="option-name">{{ option.label }}</h2>
    <div class="gap"></div>
    <!--		<p class="description">{{ option.description }}</p>-->
    <div class="group">
      <ul>
        <li>
          <span class="storage">
            {{
              option.storageAmount < 1
                ? option.storageAmount * 1000
                : option.storageAmount
            }}
            {{ option.storageDenom }}
          </span>
        </li>
        <li>
          <span class="usd-price-tag">
            ${{
              usdCost.toLocaleString(undefined, {
                maximumFractionDigits: 2
              })
            }}
            USD
          </span>
        </li>
        <li v-if="props.option.price">
          <span class="price-tag">
            ~{{
              data.jklCost.value.toLocaleString(undefined, {
                maximumFractionDigits: 2
              })
            }}
            JKL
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
      <button class="cta" @click="purchase">Select</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onMounted, ref, type Ref, watch } from 'vue'
  import type { IStoragePricingOption } from '@/helpers/listOptions'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type { IOracleFeed } from 'jackal.js/dist/interfaces'
  import { triggerLoadingEvent } from '@/helpers/eventBus'

  const props = defineProps<{
    activeStore: IPseudovuex
    annual: boolean
    option: IStoragePricingOption
  }>()

  interface IDataStore {
    topBarElements: string[]
    feed: IOracleFeed
    jklCost: Ref<Number>
  }

  const data: IDataStore = {
    topBarElements: ['storagePricing'],
    feed: await props.activeStore.globalOracle.getFeed('price'),
    jklCost: ref(0)
  }

  const usdCost = computed(
    () =>
      props.option.storageAmount * props.option.price * (props.annual ? 12 : 1)
  )

  async function queryStoragePrice() {
    let duration = props.annual ? 12 : 1
    const ujkl = await props.activeStore.getStoragePrice(
      props.option.storageAmount,
      duration
    )
    data.jklCost.value = Number((ujkl / 1000000).toFixed(2))
  }

  // watch for props.annual changes
  watch(
    () => props.annual,
    () => {
      queryStoragePrice()
    }
  )

  async function purchase() {
    triggerLoadingEvent('Purchasing Space')
    await props.activeStore
      .purchaseStorage(props.annual ? 12 : 1, props.option.storageAmount)
      .catch((err) => {
        console.warn(err)
        triggerLoadingEvent()
        return false
      })
    triggerLoadingEvent()
  }

  onMounted(async () => {
    await queryStoragePrice()
  })
</script>

<style lang="scss">
  .gap {
    height: 25px;
  }
</style>
