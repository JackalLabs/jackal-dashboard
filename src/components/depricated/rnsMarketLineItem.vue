<template>
  <td>
    <component :is="miscSvgList.starSolid" v-if="props.meta.mine" />
  </td>
  <td>{{ data.cleanName }}</td>
  <td>{{ displayPrice() }}</td>
  <td>
    <button v-if="!props.meta.mine" class="primary-btn" @click="buyRns">
      Purchase
    </button>
  </td>
  <td>
    <button
      aria-controls=""
      aria-expanded="false"
      class="disclosure-toggle menu"
      type="button"
      @click="toggleOptions($event.currentTarget)"
    >
      <component :is="miscSvgList['options']" class="optionIcon" />
    </button>
    <div v-if="data.dropdownOpen.value" class="disclosure-container">
      <transition appear name="fade">
        <ul class="dropdown">
          <li v-if="props.meta.mine" class="dropdown-item" @click="delistRns">
            <button type="button">
              <span>Unlist</span>
            </button>
          </li>
          <li v-else class="dropdown-item" @click="bidRns">
            <button type="button">
              <span>Offer</span>
            </button>
          </li>
          <li
            v-for="(item, index) in data.menuItems"
            :key="index"
            class="dropdown-item"
            @click="callMenuFunc(item.func)"
          >
            <button type="button">
              <span>{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </transition>
    </div>
  </td>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import { miscSvgList } from '@/helpers/globals'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import { parseExpiration, toggleAriaExpanded } from '@/helpers/util'
  import type { IRnsExpandedForSaleItem } from 'jackal.js/dist/interfaces'

  const props = defineProps<{
    activeStore: IPseudovuex
    meta: IRnsExpandedForSaleItem
    build: any
  }>()

  interface INameServiceMenuItem {
    label: string
    func: string
  }

  interface IDataStore {
    menuItems: INameServiceMenuItem[]
    dropdownOpen: Ref<boolean>
    cleanName: string
  }

  const data: IDataStore = {
    menuItems: [
      {
        label: 'Details',
        func: 'showDetails'
      }
    ],
    dropdownOpen: ref(false),
    cleanName: props.meta.name.replace('.jkl', '')
  }

  function displayPrice() {
    const nPrice = Number(props.meta.price.replace('ujkl', '')) / 1000000
    // TODO - make real numbers
    const usd = nPrice * 0.2
    return `${nPrice} | $${usd}`
  }

  async function formatExpiration() {
    return parseExpiration(0)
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

  async function showDetails() {}

  async function callMenuFunc(funcName: string) {
    switch (funcName) {
      case 'showDetails':
        await showDetails()
        break
      default:
        console.error('Function Selection Error')
    }
  }

  function toggleOptions(target: any) {
    const table = document.getElementsByClassName('files-table')[0]
    data.dropdownOpen.value = toggleAriaExpanded(table, target as Element)
  }
</script>

<style lang="scss"></style>
