<template>
  <li class="tile">
    <h3>{{ data.cleanName }}</h3>
    <div>
      <!--      Top Line-->
      <div class="flags">
        <component :is="miscSvgList.starSolid" v-if="props.meta.mine" />
      </div>
      <div v-outside="closeOptions" class="disclosure-container">
        <button
          aria-controls=""
          aria-expanded="false"
          class="disclosure-toggle menu"
          type="button"
          @click="openOptions($event.currentTarget)"
        >
          <component :is="miscSvgList['options']" class="optionIcon" />
        </button>
        <OptionsMenu
          v-if="data.dropdownOpen.value"
          :menuItems="activeMenuItems()"
          @selectFunc="callMenuFunc($event)"
        />
      </div>
      <!--      End Top Line-->

      <div class="padding">
        <p>Expires: {{ props.meta.expireDate }}</p>
        <hr aria-hidden="true" />
        <p class="price">
          <span>Price $JKL:</span> <span>{{ displayJklPrice() }}</span>
        </p>
        <p class="price">
          <span>Price $USD:</span> <span>{{ displayUsdPrice() }}</span>
        </p>
        <template v-if="!props.meta.mine">
          <div class="buttons">
            <button class="primary-btn" @click="buyRns">Buy Now</button>
            <button class="primary-btn" @click="bidRns">Make Offer</button>
          </div>
        </template>
      </div>
    </div>
    <RnsViewDetailsModal
      v-if="data.viewOpen.value"
      :meta="data.rnsProperties"
      @dismiss="() => {data.viewOpen.value = false}"
    />
  </li>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'
  import { miscSvgList } from '@/helpers/globals'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import OptionsMenu from '@/components/OptionsMenu.vue'
  import type { IRnsExpandedForSaleItem, IRnsItem } from '@jackallabs/jackal.js'
  import { condenseLargeNumbers } from '@/helpers/util'
  import RnsViewDetailsModal from '@/components/Modals/RnsViewDetailsModal.vue'

  const props = defineProps<{
    activeStore: IPseudovuex
    meta: IRnsExpandedForSaleItem
    build: any
    jklPrice: number
  }>()

  interface IDataStore {
    menuItems: IOptionsMenuItem[]
    dropdownOpen: Ref<boolean>
    viewOpen: Ref<boolean>
    cleanName: string,
    rnsProperties: IRnsItem
  }

  const data: IDataStore = {
    menuItems: [
      {
        label: 'Details',
        func: 'showDetails'
      }
    ],
    dropdownOpen: ref(false),
    viewOpen: ref(false),
    cleanName: props.meta.name.replace('.jkl', ''),
    rnsProperties: await props.activeStore.globalRns.findSingleRns(props.meta.name)
  }

  function activeMenuItems() {
    if (props.meta.mine) {
      return [{ label: 'Unlist', func: 'delistRns' }, ...data.menuItems]
    } else {
      return data.menuItems
    }
  }

  async function callMenuFunc(funcName: string) {
    switch (funcName) {
      case 'delistRns':
        await delistRns()
        break
      case 'showDetails':
        data.viewOpen.value = true
        break
      default:
        console.error('Function Selection Error')
    }
  }

  function displayJklPrice() {
    const nPrice = Number(props.meta.price.replace('ujkl', '')) / 1000000
    return condenseLargeNumbers(nPrice, 1)
  }
  function displayUsdPrice() {
    const nPrice = Number(props.meta.price.replace('ujkl', '')) / 1000000
    const usd = nPrice * props.jklPrice
    return `~${condenseLargeNumbers(usd, 1)}`
  }


  async function bidRns() {
    const ujklPrice = Number(prompt('Enter Offer Price'))
    if (!ujklPrice) {
      triggerAlertsEvent('Offer Cancelled', true)
      return
    }
    triggerLoadingEvent('Submitting Offer')
    const jklPrice = ujklPrice * 1000000
    const msg = props.activeStore.globalRns.makeBidMsg(
      data.cleanName,
      `${jklPrice}ujkl`
    )
    await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster([msg], {})
      .catch((err) => {
        console.error(err)
        triggerLoadingEvent()
      })
    triggerLoadingEvent()
  }

  async function buyRns() {
    triggerLoadingEvent('Purchasing Listing')
    const msg = props.activeStore.globalRns.makeBuyMsg(data.cleanName)
    await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster([msg], {})
      .catch((err) => {
        console.error(err)
        triggerLoadingEvent()
      })
    triggerLoadingEvent()
    await props.build()
  }

  async function cancelBidRns() {
    triggerLoadingEvent('Cancelling Offer')
    const msg = props.activeStore.globalRns.makeCancelBidMsg(data.cleanName)
    await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster([msg], {})
      .catch((err) => {
        console.error(err)
        triggerLoadingEvent()
      })
    triggerLoadingEvent()
  }

  async function delistRns() {
    triggerLoadingEvent('Removing From Marketplace')
    const msg = props.activeStore.globalRns.makeDelistMsg(data.cleanName)
    await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster([msg], {})
      .catch((err) => {
        console.error(err)
        triggerLoadingEvent()
      })
    triggerLoadingEvent()
    await props.build()
  }

  function openOptions(target: any) {
    // toggleAriaExpanded(filesTable, target as Element)
    data.dropdownOpen.value = true
  }

  function closeOptions() {
    data.dropdownOpen.value = false
  }

  function viewMarketDetails() {}

  function reviewOffers() {}

  function showDetails() {}
</script>
<style lang="scss"></style>
