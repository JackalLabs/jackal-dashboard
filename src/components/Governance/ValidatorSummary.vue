<template>
  <li class="tile">
    <h3>
      {{ props.row }}
      <component :is="allSvgList.defaultValidator" />
      {{ props.validator.description.moniker }}
    </h3>
<!--    <table-->
<!--      class="files-table"-->
<!--      v-if="props.validator.stakedWith"-->
<!--    >-->
    <table
      class="files-table"
      v-if="true"
    >
      <thead>
        <tr>
          <th scop="col">
            <span>Total Staked</span>
          </th>
          <th scop="col">
            <span>Available Rewards</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <span>{{ data.delegation }}</span> $JKL
          </td>
          <td>
            <span>{{ condenseLargeNumbers(data.pendingRewards) }}</span> $JKL
          </td>
        </tr>
      </tbody>
    </table>
    <div class="tbd">
      <p>
        <span>Voting Power: {{ condenseLargeNumbers(props.validator.tokens) }} $JKL</span>
      </p>
      <p>
        <span>
          Commission: {{ parseCommission() }}%
        </span>
      </p>
<!--      <p>-->
<!--        TODO - <span>Voting Rate?: tbd</span>-->
<!--      </p>-->
    </div>
    <div v-outside="closeOptions" class="disclosure-container">
      <button
        type="button"
        class="disclosure-toggle menu"
        aria-controls=""
        aria-expanded="false"
        @click="openOptions($event.currentTarget)"
      >
        <component class="optionIcon" :is="allSvgList.options" />
      </button>
      <OptionsMenu
        v-if="data.dropdownOpen.value"
        :menuItems="activeMenuItems()"
        @selectFunc="callMenuFunc($event)"
      />
    </div>
    <ValidatorDetailsModal
      v-if="data.viewDetails.value"
      :validator="props.validator"
      :func="closeDetails"
    />
    <DelegateModal
      v-if="data.viewStake.value"
      :currentDelegation="data.delegation"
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
      :selectedValidator="props.validator.operatorAddress"
      :func="redelegateFromVal"
    />
  </li>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { IStakingValidatorStaked } from 'jackal.js/dist/interfaces'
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
  activeStore: IPseudovuex,
  validator: IStakingValidatorStaked,
  row: number
}>()

interface IDataStore {
  menuItems: IOptionsMenuItem[],
  stakedMenuItems: IOptionsMenuItem[],
  dropdownOpen: Ref<boolean>,
  pendingRewards: number,
  delegation: string,
  viewDetails: Ref<boolean>,
  viewStake: Ref<boolean>,
  viewUnstake: Ref<boolean>,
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
  pendingRewards: await props.activeStore.globalGov.getCondensedRewards(props.validator.operatorAddress),
  delegation: condenseLargeNumbers(props.validator.stakedDetails?.balance.amount),
  viewDetails: ref(false),
  viewStake: ref(false),
  viewUnstake: ref(false),
  viewRedelegate: ref(false)
}

function activeMenuItems () {
  if (props.validator.stakedWith) {
    return [...data.menuItems, ...data.stakedMenuItems]
  } else {
    return data.menuItems
  }
}

async function callMenuFunc (funcName: string) {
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

function parseCommission () {
  const rate = Number(props.validator.commission.commissionRates.rate)
  return (rate / 10000000000000000).toLocaleString(undefined, { maximumFractionDigits: 2 })
}

function openDetails () {
  data.viewDetails.value = true
}
async function closeDetails () {
  data.viewDetails.value = false
}
function openStake () {
  data.viewStake.value = true
}
async function stakeToVal (amount: number): Promise<void> {
  data.viewStake.value = false
  if (!amount) {
    triggerAlertsEvent('Delegation Cancelled', true)
    return
  } else {
    try {
      triggerLoadingEvent('Submitting Delegation')
      await props.activeStore.globalGov.delegateTokens(props.validator.operatorAddress, amount)
      triggerLoadingEvent()
      triggerAlertsEvent('Delegation successful', false)
    } catch (err) {
      triggerLoadingEvent()
      triggerAlertsEvent('Delegation failed', true)
      alert(err)
    }
  }
}
function openUnstake () {
  data.viewUnstake.value = true
}
async function unstakeFromVal (amount: number) {
  data.viewUnstake.value = false
  if (!amount) {
    triggerAlertsEvent('Undelegation Cancelled', true)
    return
  } else {
    try {
      triggerLoadingEvent('Submitting Undelegation')
      await props.activeStore.globalGov.undelegateTokens(props.validator.operatorAddress, amount)
      triggerLoadingEvent()
      triggerAlertsEvent('Undelegation successful', false)
    } catch (err) {
      triggerLoadingEvent()
      triggerAlertsEvent('Undelegation failed', true)
      alert(err)
    }
  }
}
function openRedelegate () {
  data.viewRedelegate.value = true
}
async function redelegateFromVal (val: string, amt: number) {
  data.viewRedelegate.value = false
  if (!val || !amt) {
    triggerAlertsEvent('Redelegation Cancelled', true)
    return
  } else {
    try {
      triggerLoadingEvent('Submitting Redelegation')
      await props.activeStore.globalGov.redelegateTokens(props.validator.operatorAddress, val, amt)
      triggerLoadingEvent()
      triggerAlertsEvent('Redelegation successful', false)
    } catch (err) {
      triggerLoadingEvent()
      triggerAlertsEvent('Redelegation failed', true)
      alert(err)
    }
  }
}
async function claimRewards () {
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

function openOptions (target: any) {
  // toggleAriaExpanded(filesTable, target as Element)
  data.dropdownOpen.value = true
}
function closeOptions () {
  data.dropdownOpen.value = false
}
</script>

<style lang="scss" >
.card {
  position:relative;
  text-align:left;
  padding:1rem;
  border-radius:.5rem;
  background:rgba(130,224,155, 0.2);
  color:var(--clr-gray-cadet);
  height:100%;
  line-height: 1;
  vertical-align: baseline;
}

.card div {
    margin: 5px 0;
}

.primary-btn{
  padding: .5rem 2rem;
  margin: 0.2rem;
  border-radius: .5rem;
  // border: 1px solid #040D21; in app.vue
  background-color: #258181;
  color: #FFFFFF;
  font-weight: bold;
  border:1px solid transparent;
}
.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}
</style>
