<template>
  <td>
    <!--Available Offers Icon/Button-->
    <!--    <button-->
    <!--      v-if="offers"-->
    <!--      class="primary-btn"-->
    <!--      @click="reviewOffers"-->
    <!--    >-->
    <!--      <component-->
    <!--        :is="miscSvgList.offers"-->
    <!--      />-->
    <!--    </button>-->
  </td>
  <td>{{ props.meta.name }}</td>
  <td>{{ data.expiration.value }}</td>
  <td>
    <!--    Not sure what we are doing with the space yet-->
  </td>
  <td>
    <button
      aria-controls=""
      aria-expanded="false"
      class="disclosure-toggle menu"
      type="button"
      @click="toggleOptions($event.currentTarget)"
    >
      <component :is="miscSvgList.options" class="optionIcon" />
    </button>
    <div v-if="data.dropdownOpen.value" class="disclosure-container">
      <transition appear name="fade">
        <ul class="dropdown">
          <template v-if="!props.meta.locked">
            <li v-if="!props.listed" @click="listRns">
              <button type="button">
                <span>List</span>
              </button>
            </li>
            <li v-else @click="delistRns">
              <button type="button">
                <span>Unlist</span>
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
          </template>
          <li
            v-for="(item, index) in data.sharedMenuItems"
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
  import { onMounted, ref } from 'vue'
  import { miscSvgList } from '@/helpers/globals'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import type { IRnsOwnedItem, IRnsRecordItem } from 'jackal.js/dist/interfaces'
  import { toggleAriaExpanded } from '@/helpers/util'
  import { formatRnsExpiration } from '@/helpers/rns'

  const props = defineProps<{
    activeStore: IPseudovuex
    listed: boolean
    meta: IRnsOwnedItem
    build: any
  }>()

  interface INameServiceMenuItem {
    label: string
    func: string
  }

  interface IDataStore {
    menuItems: INameServiceMenuItem[]
    sharedMenuItems: INameServiceMenuItem[]
    dropdownOpen: Ref<boolean>
    expiration: Ref<string>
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
    expiration: ref('')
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

  async function addRecord(recordValues: IRnsRecordItem) {
    triggerLoadingEvent('TBD')
    const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
    await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster([msg], {})
      .catch((err) => {
        console.error(err)
        triggerLoadingEvent()
      })
    triggerLoadingEvent()
  }

  async function reviewOffers() {}

  async function callMenuFunc(funcName: string) {
    console.log('hit')
    switch (funcName) {
      case 'renewRns':
        await renewRns()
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

  function toggleOptions(target: any) {
    const table = document.getElementsByClassName('files-table')[0]
    data.dropdownOpen.value = toggleAriaExpanded(table, target as Element)
  }

  onMounted(async () => {
    data.expiration.value = await formatRnsExpiration(props.meta.expires)
    console.log(data.expiration.value)
  })
</script>

<style lang="scss"></style>
