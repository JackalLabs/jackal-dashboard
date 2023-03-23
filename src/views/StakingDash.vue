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
          <table class="files-table">
            <thead>
            <tr>
              <th scop="col">
                <!--                  Blank space for validator icon-->
              </th>
              <th scop="col">
                <span>Validator</span>
              </th>
              <th scop="col" aria-sort="descending">
                <span>Voting Power</span>
              </th>
              <th scop="col">
                <span>My Delegation (Rewards)</span>
              </th>
              <th scop="col">
                Options
              </th>
            </tr>
            </thead>
            <tbody>
            <tr
              v-for="(val, index) of data.allValidators"
              :key="index"
            >
              <ValidatorSummary
                :govStuffs="props.activeStore.globalGov"
                :validator="val"
              />
            </tr>
            </tbody>
          </table>
        </div>

        <div
          id="allactivetabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="all-active-tab"
          v-if="data.currentTab.value === 'allactivetabpanel'"
        >
        </div>

        <div
          id="allinactivetabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="all-inactive-tab"
          v-if="data.currentTab.value === 'allinactivetabpanel'"
        >
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IStakingValidator } from 'jackal.js'
import { ref } from 'vue'
import type { Ref } from 'vue'

import ValidatorPanel from '@/components/Governance/ValidatorPanel.vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { ICoin } from 'jackal.js/dist/interfaces'
import { toggleAriaSelected } from '@/helpers/util'
import ValidatorSummary from '@/components/Governance/ValidatorSummary.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[],
  currentTab: Ref<string>,
  currentTabParentId: Ref<string>,

  jklBalance: Ref<string>,
  stakedTotal: Ref<string>,
  claimableTotal: Ref<string>,
  allDelegatorValidators: IStakingValidator[],
  allValidators: IStakingValidator[]
}

const data: IDataStore = {
  topBarElements: [],
  currentTab: ref('stakedtabpanel'),
  currentTabParentId: ref('staked-tab'),
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  stakedTotal: ref((Number(await props.activeStore.globalGov.getTotalStaked()) / 1000000).toLocaleString()),
  claimableTotal: ref(await props.activeStore.getTotalClaimableRewards()),
  allDelegatorValidators: await props.activeStore.globalGov.getAllDelegatorValidatorDetails(),
  allValidators: await props.activeStore.globalGov.getAllValidatorDetails('bonded')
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

// async function claimingDelegatorRewards (validatorAddresses: string[]) {
//   const validatorArray = (await props.activeStore.globalGov.claimDelegatorRewards(validatorAddresses)).map((val: IStakingValidator) => val.operatorAddress)
//   return await props.activeStore.globalGov.claimDelegatorRewards(validatorArray)
// }

</script>

<style lang="scss">
ul {
  list-style-type: none;
}
</style>
