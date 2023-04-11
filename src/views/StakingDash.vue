<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />

    <div class="main-container tabs">
      <main>
        <h1 id="tablabel">Staking</h1>
        <div role="tablist" aria-labelledby="tablabel" class="automatic">
          <button
            id="staked-tab"
            class="primary-btn"
            type="button"
            role="tab"
            aria-selected="true"
            aria-controls="stakedtabpanel"
            @click="changeActiveTab($event.currentTarget)"
          >
            <h2>My Staked Validators</h2>
          </button>
          <button
            id="all-active-tab"
            class="primary-btn"
            type="button"
            role="tab"
            aria-selected="false"
            aria-controls="allactivetabpanel"
            tabindex="-1"
            @click="changeActiveTab($event.currentTarget)"
          >
            <h2>All Active Validators</h2>
          </button>
          <button
            id="all-inactive-tab"
            class="primary-btn"
            type="button"
            role="tab"
            aria-selected="false"
            aria-controls="allinactivetabpanel"
            tabindex="-1"
            @click="changeActiveTab($event.currentTarget)"
          >
            <h2>All Inactive Validators</h2>
          </button>
        </div>
        <div
          id="stakedtabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="staked-tab"
          v-if="data.currentTab.value === 'stakedtabpanel'"
        >
<!--          <ul class="tiles staked-vals">-->
<!--            <ValidatorSummary-->
<!--              v-for="(val, index) of data.allDelegatorValidators"-->
<!--              :key="index"-->
<!--              :activeStore="props.activeStore"-->
<!--              :validator="val"-->
<!--            />-->
<!--          </ul>-->
        </div>

        <div
          id="allactivetabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="all-active-tab"
          v-if="data.currentTab.value === 'allactivetabpanel'"
        >
          <ul class="tiles all-active-vals">
            <ValidatorSummary
              v-for="(val, index) of Object.values(props.activeStore.getActiveValidators())"
              :key="index"
              :row="index + 1"
              :activeStore="props.activeStore"
              :validator="val"
            />
          </ul>
        </div>

        <div
          id="allinactivetabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="all-inactive-tab"
          v-if="data.currentTab.value === 'allinactivetabpanel'"
        >
        </div>
<!--        <ul class="tiles all-active-vals">-->
<!--          <ValidatorSummary-->
<!--            v-for="(val, index) of data.allInactiveValidators"-->
<!--            :key="index"-->
<!--            :activeStore="props.activeStore"-->
<!--            :validator="val"-->
<!--          />-->
<!--        </ul>-->
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'

// import ValidatorPanel from '@/components/Modals/ValidatorPanel.vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { ICoin, IStakingValidatorStakedMap } from 'jackal.js/dist/interfaces'
import { toggleAriaSelected } from '@/helpers/util'
import ValidatorSummary from '@/components/Governance/ValidatorSummary.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[],
  currentTab: Ref<string>,
  currentTabParentId: Ref<string>,

  jklBalance: Ref<string>,
  stakedTotal: Ref<string>,
  claimableTotal: Ref<number>,
  allDelegatorValidators: IStakingValidatorStakedMap,
  allActiveValidators: IStakingValidatorStakedMap,
  allInactiveValidators: IStakingValidatorStakedMap
}

const data: IDataStore = {
  topBarElements: [],
  currentTab: ref('stakedtabpanel'),
  currentTabParentId: ref('staked-tab'),
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  stakedTotal: ref((Number(await props.activeStore.globalGov.getTotalStaked()) / 1000000).toLocaleString()),
  claimableTotal: ref(await props.activeStore.globalGov.getCondensedTotalRewards()),
  allDelegatorValidators: await props.activeStore.globalGov.getStakedValidatorDetailsMap(),
  allActiveValidators: await props.activeStore.globalGov.getMergedValidatorDetailsStakedMap('BONDED'),
  allInactiveValidators: await props.activeStore.globalGov.getInactiveMergedValidatorDetailsStakedMap()
}

function changeActiveTab (target: any): void {
  if (data.currentTabParentId.value === target.id) {
    // do nothing
  } else {
    toggleAriaSelected(document.getElementById(data.currentTabParentId.value) as HTMLElement)
    toggleAriaSelected(target as HTMLElement)
    data.currentTab.value = target.getAttribute('aria-controls')
    data.currentTabParentId.value = target.id
  }
}

// Async functions (without parameters) relating to govHandler

async function calculateClaimableTotal () {
  const rewards = await props.activeStore.globalGov.getTotalRewards()
  const totalRewards = rewards.total.reduce((acc: number, coin: ICoin) => {
    acc += Number(coin.amount)
    return acc
  }, 0)
  return (totalRewards / 1000000).toLocaleString()
}
const totalClaimable = await calculateClaimableTotal()

onMounted(() => {
  props.activeStore.refreshDelegatorValidators()
  props.activeStore.refreshActiveValidators()
  props.activeStore.refreshInactiveValidators()
})

// async function claimingDelegatorRewards (validatorAddresses: string[]) {
//   const validatorArray = (await props.activeStore.globalGov.claimDelegatorRewards(validatorAddresses)).map((val: IStakingValidator) => val.operatorAddress)
//   return await props.activeStore.globalGov.claimDelegatorRewards(validatorArray)
// }
</script>

<style lang="scss">
ul {
  list-style-type: none;
}
div[role=tabpanel] {
  overflow: auto;
  height: calc(100vh - 150px);
}
</style>
