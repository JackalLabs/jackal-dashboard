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
          @click="openOptions"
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

      <p>Expires: {{ data.expires.value }}</p>
    </div>
    <RnsRenewalModal
      v-if="data.renewalOpen.value"
      :func="renewRns"
    />
    <RnsManageDetailsModal
      v-if="data.manageOpen.value"
      :meta="props.meta"
      :func="manageRnsMeta"
    />
  </li>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type { IRnsExpandedItem } from '@jackallabs/jackal.js'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'
  import { miscSvgList } from '@/helpers/globals'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import OptionsMenu from '@/components/OptionsMenu.vue'
  import RnsRenewalModal from '@/components/Modals/RnsRenewalModal.vue'
  import RnsManageDetailsModal from '@/components/Modals/RnsManageDetailsModal.vue'
  import type IRnsContents from '@/interfaces/IRnsContents'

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
    renewalOpen: Ref<boolean>
    manageOpen: Ref<boolean>
    expires: Ref<string>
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
        func: 'openRenewRns'
      },
      {
        label: 'Manage',
        func: 'openManageRnsMeta'
      }
    ],
    dropdownOpen: ref(false),
    renewalOpen: ref(false),
    manageOpen: ref(false),
    expires: ref(props.meta.expireDate)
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

  async function callMenuFunc(funcName: string, cap?: any) {
    console.log('hit')
    console.log('cap', cap)
    switch (funcName) {
      case 'listRns':
        await listRns()
        break
      case 'delistRns':
        await delistRns()
        break
      case 'openRenewRns':
        await openModal('renew')
        break
      case 'openManageRnsMeta':
        await openModal('manage')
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

  async function renewRns(duration: string) {
    closeModal('renew')
    if (!duration) {
      triggerAlertsEvent('RNS Renewal Cancelled', true)
      return
    } else {
      const renewBundle = {
        nameToRegister: props.meta.name,
        yearsToRegister: Number(duration) || 1,
        data: props.meta.data
      }
      const flexibleYear = (renewBundle.yearsToRegister > 1) ? 'years' : 'year'
      triggerLoadingEvent(`Renewing ${props.meta.name} for ${renewBundle.yearsToRegister} ${flexibleYear}`)
      const msg = props.activeStore.globalRns.makeNewRegistrationMsg(renewBundle)
      await props.activeStore.globalWallet
        .getProtoHandler()
        .debugBroadcaster([msg], {})
        .catch((err) => {
          alert(err)
          triggerLoadingEvent()
        })
      const record = (await props.activeStore.getAllOwnedRnsNames())[props.meta.name]
      data.expires.value = record.expireDate
      triggerLoadingEvent()
      triggerAlertsEvent('RNS Renewal Successful', false)
    }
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

  async function manageRnsMeta(recordValues: IRnsContents) {
    closeModal('manage')
    if (!recordValues) {
      triggerAlertsEvent('RNS Content Update Cancelled', true)
      return
    } else {
      triggerLoadingEvent(`Updating Content for ${props.meta.name}`)
      const msg = props.activeStore.globalRns.makeUpdateMsg(props.meta.name, JSON.stringify(recordValues))
      await props.activeStore.globalWallet
        .getProtoHandler()
        .debugBroadcaster([msg], {})
        .catch((err) => {
          alert(err)
          triggerLoadingEvent()
        })
      triggerLoadingEvent()
    }
  }

  function openOptions() {
    // toggleAriaExpanded(filesTable, target as Element)
    data.dropdownOpen.value = true
  }

  function closeOptions() {
    data.dropdownOpen.value = false
  }

  function openModal(target: 'renew' | 'manage') {
    switch (target) {
      case 'renew':
        data.renewalOpen.value = true
        break
      case 'manage':
        triggerAlertsEvent('RNS Content Updates Coming Soon', true)
        break
        // data.manageOpen.value = true
        // break
      default:
        console.warn('Invalid openModal() target')
    }
  }

  function closeModal(target: 'renew' | 'manage') {
    switch (target) {
      case 'renew':
        data.renewalOpen.value = false
        break
      case 'manage':
        data.manageOpen.value = false
        break
      default:
        console.warn('Invalid closeModal() target')
    }
  }

  function viewMarketDetails() {}

  function reviewOffers() {}
</script>
<style lang="scss"></style>
