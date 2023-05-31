<template>
  <li class="tile">
    <h3>{{ props.meta.name }}</h3>
    <div class="myRnsVault padding">
      <!--      Top Line-->
      <div class="flags">
        <button v-if="props.listed" @click="viewMarketDetails">
          <component :is="miscSvgList.market" />
        </button>
        <!--        <button-->
        <!--          v-if="offers"-->
        <!--          @click="reviewOffers"-->
        <!--        >-->
        <!--          <component :is="miscSvgList.dollar" />-->
        <!--        </button>-->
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
      <!--      TODO - Roy this should be an h3, but that forces it to all caps-->

      <p>Expires: {{ props.meta.expireDate }}</p>
    </div>
  </li>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type { IRnsExpandedItem, IRnsItem } from 'jackal.js'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'
  import { miscSvgList } from '@/helpers/globals'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import OptionsMenu from '@/components/OptionsMenu.vue'
  import { formatRnsExpiration } from '@/helpers/rns'

  const props = defineProps<{
    activeStore: IPseudovuex
    listed: boolean
    meta: IRnsExpandedItem
    build: any
  }>()

  interface IDataStore {
    menuItems: IOptionsMenuItem[]
    sharedMenuItems: IOptionsMenuItem[]
    dropdownOpen: Ref<boolean>
    // expires: string
  }

  const data: IDataStore = {
    menuItems: [
      {
        label: 'Transfer',
        func: 'transferRns'
      },
      {
        label: 'Delete',
        func: 'deleteRns'
      }
    ],
    sharedMenuItems: [
      {
        label: 'Renew',
        func: 'renewRns'
      },
      {
        label: 'Manage',
        func: 'manageRnsMeta'
      }
    ],
    dropdownOpen: ref(false),
    // expires: await formatRnsExpiration(props.meta.expires)
  }

  function activeMenuItems() {
    if (props.meta.locked) {
      return data.sharedMenuItems
    } else {
      const items: IOptionsMenuItem[] = []
      props.listed
        ? items.push({ label: 'Unlist', func: 'delistRns' })
        : items.push({ label: 'List', func: 'listRns' })
      items.push(...data.sharedMenuItems, ...data.menuItems)
      return items
    }
  }

  async function callMenuFunc(funcName: string) {
    console.log('hit')
    switch (funcName) {
      case 'listRns':
        await listRns()
        break
      case 'delistRns':
        await delistRns()
        break
      case 'renewRns':
        await renewRns()
        break
      case 'manageRnsMeta':
        await manageRnsMeta()
        break
      case 'transferRns':
        await transferRns()
        break
      case 'deleteRns':
        await deleteRecord()
        break
      default:
        console.error('Function Selection Error')
    }
  }

  async function listRns() {
    const ujklPrice = Number(prompt('Enter Sell Price'))
    if (!ujklPrice) {
      triggerAlertsEvent('RNS Listing Cancelled', true)
      return
    }
    triggerLoadingEvent('Listing RNS Address On Marketplace')
    const jklPrice = ujklPrice * 1000000
    const msg = props.activeStore.globalRns.makeListMsg(
      props.meta.name,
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
    await props.build()
    // TODO make add conditional to success
  }

  async function delistRns() {
    triggerLoadingEvent('Removing From Marketplace')
    const msg = props.activeStore.globalRns.makeDelistMsg(props.meta.name)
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

  async function renewRns() {
    triggerAlertsEvent('Renewals Coming Soon', false)
  }

  async function transferRns() {
    const receiver = prompt('Enter RNS Recipient')
    if (!receiver) {
      triggerAlertsEvent('Transfer Cancelled', true)
      return
    }
    triggerLoadingEvent(`Sending ${props.meta.name} to ${receiver}`)
    const msg = props.activeStore.globalRns.makeTransferMsg(
      props.meta.name,
      receiver
    )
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

  async function deleteRecord() {
    triggerLoadingEvent('Deleting RNS Address')
    const msg = props.activeStore.globalRns.makeDelRecordMsg(props.meta.name)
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

  async function acceptBid(rns: string, from: string) {
    triggerLoadingEvent('Accepting Offer', true)
    const msg = props.activeStore.globalRns.makeAcceptBidMsg(rns, from)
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

  function manageRnsMeta() {}

  function viewMarketDetails() {}

  function reviewOffers() {}
</script>
<style lang="scss"></style>
