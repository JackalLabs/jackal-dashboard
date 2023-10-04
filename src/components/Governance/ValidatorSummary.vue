<template>
  <li class="box">
<!--    <span class="rank">{{ props.row }}</span>-->
<!--    <span aria-hidden="true" class="header-icon">-->
<!--      <component :is="allSvgList.defaultValidator"/>-->
<!--    </span>-->
    <h3>
      <span class="header-text">{{ props.validator.description.moniker }}</span>
    </h3>

    <ul v-if="true" class="staked-available">
      <li>
        <span class="key">Total Staked </span>
        <span class="value">
          {{ data.delegation }}
          <span class="unit">JKL</span>
        </span>
      </li>
      <li>
        <span class="key">Available Rewards </span>
        <span class="value">
          {{ condenseLargeNumbers(data.pendingRewards) }}
          <span class="unit">JKL</span>
        </span>
      </li>
    </ul>

    <ul class="current-status">
      <li>
        <span class="key">Voting Power: </span>
        <span class="value pink">
          {{ condenseLargeNumbers(props.validator.tokens) }} $JKL
        </span>
      </li>
      <li>
        <span class="key">Commission: </span>
        <span class="value">{{ parseCommission() }}%</span>
      </li>
    </ul>

    <div v-outside="closeOptions" class="disclosure-container">
      <button
        aria-controls=""
        aria-expanded="false"
        class="disclosure-toggle menu"
        type="button"
        @click="openOptions($event.currentTarget)"
      >
        <component :is="allSvgList.options" class="optionIcon" />
      </button>

      <OptionsMenu
        v-if="data.dropdownOpen.value"
        :menuItems="activeMenuItems()"
        @selectFunc="callMenuFunc($event)"
      />
    </div>

    <ValidatorDetailsModal
      v-if="data.viewDetails.value"
      :func="closeDetails"
      :validator="props.validator"
    />
    <DelegateModal
      v-if="data.viewStake.value"
      :currentDelegation="data.delegation"
      :currentAvailable="data.wrappedAvailable"
      :func="stakeToVal"
    />
    <UndelegateModal
      v-if="data.viewUnstake.value"
      :currentDelegation="data.delegation"
      :func="unstakeFromVal"
    />
    <RedelegateModal
      v-if="data.viewRedelegate.value"
      :activeStore="props.activeStore"
      :currentDelegation="data.delegation"
      :func="redelegateFromVal"
      :selectedValidator="props.validator.operatorAddress"
    />
  </li>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type { IStakingValidatorStaked } from '@jackallabs/jackal.js'
  import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { allSvgList } from '@/helpers/globals'
  import { condenseLargeNumbers } from '@/helpers/util'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import OptionsMenu from '@/components/OptionsMenu.vue'
  import DelegateModal from '@/components/Modals/DelegateModal.vue'
  import UndelegateModal from '@/components/Modals/UndelegateModal.vue'
  import RedelegateModal from '@/components/Modals/RedelegateModal.vue'
  import ValidatorDetailsModal from '@/components/Modals/ValidatorDetailsModal.vue'

  const props = defineProps<{
    activeStore: IPseudovuex
    validator: IStakingValidatorStaked
    row: number
  }>()

  interface IDataStore {
    menuItems: IOptionsMenuItem[]
    stakedMenuItems: IOptionsMenuItem[]
    dropdownOpen: Ref<boolean>
    pendingRewards: number
    delegation: string
    wrappedAvailable: string
    viewDetails: Ref<boolean>
    viewStake: Ref<boolean>
    viewUnstake: Ref<boolean>
    viewRedelegate: Ref<boolean>
  }

  const data: IDataStore = {
    menuItems: [
      {
        label: 'Details',
        func: 'openDetails'
      },
      {
        label: 'Stake',
        func: 'openStake'
      }
    ],
    stakedMenuItems: [
      {
        label: 'Unstake',
        func: 'openUnstake'
      },
      {
        label: 'Redelegate',
        func: 'openRedelegate'
      },
      {
        label: 'Claim',
        func: 'claimRewards'
      }
    ],
    dropdownOpen: ref(false),
    pendingRewards: props.activeStore.getOneValidatorReward(
      props.validator.operatorAddress
    ),
    delegation: condenseLargeNumbers(
      props.validator.stakedDetails?.balance.amount || 0
    ),
    wrappedAvailable: await props.activeStore.getCondensedJackalBalance(),
    viewDetails: ref(false),
    viewStake: ref(false),
    viewUnstake: ref(false),
    viewRedelegate: ref(false)
  }

  function activeMenuItems() {
    if (props.validator.stakedWith) {
      return [...data.menuItems, ...data.stakedMenuItems]
    } else {
      return data.menuItems
    }
  }

  async function callMenuFunc(funcName: string) {
    switch (funcName) {
      case 'openDetails':
        await openDetails()
        break
      case 'openStake':
        await openStake()
        break
      case 'openUnstake':
        await openUnstake()
        break
      case 'openRedelegate':
        await openRedelegate()
        break
      case 'claimRewards':
        await claimRewards()
        break
      default:
        console.error('Function Selection Error')
    }
  }

  function parseCommission() {
    const rate = Number(props.validator.commission.commissionRates.rate)
    return (rate / 10000000000000000).toLocaleString(undefined, {
      maximumFractionDigits: 2
    })
  }

  function openDetails() {
    data.viewDetails.value = true
  }

  async function closeDetails() {
    data.viewDetails.value = false
  }

  function openStake() {
    data.viewStake.value = true
  }

  async function stakeToVal(amount: number): Promise<void> {
    data.viewStake.value = false
    if (!amount) {
      triggerAlertsEvent('Delegation Cancelled', true)
      return
    } else {
      try {
        triggerLoadingEvent('Submitting Delegation')
        await props.activeStore.globalGov.delegateTokens(
          props.validator.operatorAddress,
          amount
        )
        triggerLoadingEvent()
        triggerAlertsEvent('Delegation successful', false)
      } catch (err) {
        triggerLoadingEvent()
        triggerAlertsEvent('Delegation failed', true)
        alert(err)
      }
    }
  }

  function openUnstake() {
    data.viewUnstake.value = true
  }

  async function unstakeFromVal(amount: number) {
    data.viewUnstake.value = false
    if (!amount) {
      triggerAlertsEvent('Undelegation Cancelled', true)
      return
    } else {
      try {
        triggerLoadingEvent('Submitting Undelegation')
        await props.activeStore.globalGov.undelegateTokens(
          props.validator.operatorAddress,
          amount
        )
        triggerLoadingEvent()
        triggerAlertsEvent('Undelegation successful', false)
      } catch (err) {
        triggerLoadingEvent()
        triggerAlertsEvent('Undelegation failed', true)
        alert(err)
      }
    }
  }

  function openRedelegate() {
    data.viewRedelegate.value = true
  }

  async function redelegateFromVal(val: string, amt: number) {
    data.viewRedelegate.value = false
    if (!val || !amt) {
      triggerAlertsEvent('Redelegation Cancelled', true)
      return
    } else {
      try {
        triggerLoadingEvent('Submitting Redelegation')
        await props.activeStore.globalGov.redelegateTokens(
          props.validator.operatorAddress,
          val,
          amt
        )
        triggerLoadingEvent()
        triggerAlertsEvent('Redelegation successful', false)
      } catch (err) {
        triggerLoadingEvent()
        triggerAlertsEvent('Redelegation failed', true)
        alert(err)
      }
    }
  }

  async function claimRewards() {
    try {
      triggerLoadingEvent('Claiming Rewards')
      await props.activeStore.globalGov.claimDelegatorRewards([
        props.validator.operatorAddress
      ])
      triggerLoadingEvent()
      triggerAlertsEvent('Rewards claimed', false)
    } catch (err) {
      triggerLoadingEvent()
      triggerAlertsEvent('Rewards claiming failed', true)
      alert(err)
    }
  }

  function openOptions(target: any) {
    // toggleAriaExpanded(filesTable, target as Element)
    data.dropdownOpen.value = true
  }

  function closeOptions() {
    data.dropdownOpen.value = false
  }
</script>

<style lang="scss">

</style>
