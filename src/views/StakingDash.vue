<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />

    <div class="main-container tabs">
      <main>
        <h1 id="tablabel">Staking</h1>
        <div>
          <StakingPanel
            :panelLabel="'Total Staked'"
            :jklAmount="data.stakedTotal.value"
            :jklPrice="data.jklPrice"
          />
          <StakingPanel
            :panelLabel="'Claimable Rewards'"
            :jklAmount="data.claimableTotal.value"
            :jklPrice="data.jklPrice"
            :buttonLabel="'Claim'"
            :func="claimAllRewards"
          />
        </div>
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
          <ul class="tiles staked-vals">
            <ValidatorSummary
              v-for="(val, index) of Object.values(props.activeStore.getDelegatorValidators())"
              :key="index"
              :row="index + 1"
              :activeStore="props.activeStore"
              :validator="val"
            />
          </ul>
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
        <ul class="tiles all-inactive-vals">
          <ValidatorSummary
            v-for="(val, index) of Object.values(props.activeStore.getInactiveValidators())"
            :key="index"
            :row="index + 1"
            :activeStore="props.activeStore"
            :validator="val"
          />
        </ul>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { toggleAriaSelected } from '@/helpers/util'
import ValidatorSummary from '@/components/Governance/ValidatorSummary.vue'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  currentTab: Ref<string>,
  currentTabParentId: Ref<string>,
  jklPrice: number
  stakedTotal: Ref<number>,
  claimableTotal: Ref<number>,
}

const data: IDataStore = {
  currentTab: ref('stakedtabpanel'),
  currentTabParentId: ref('staked-tab'),
  jklPrice: await props.activeStore.getJklPrice(),
  stakedTotal: ref(await props.activeStore.globalGov.getTotalStaked()),
  claimableTotal: ref(await props.activeStore.globalGov.getCondensedTotalRewards()),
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

async function claimAllRewards () {
  try {
    triggerLoadingEvent('Claiming All Rewards')
    await props.activeStore.globalGov.claimDelegatorRewards(
      Object.keys(props.activeStore.getDelegatorValidators())
    )
    triggerLoadingEvent()
    triggerAlertsEvent('Claiming successful', false)
  } catch (err) {
    triggerLoadingEvent()
    triggerAlertsEvent('Claiming failed', true)
    alert(err)
  }
}

onMounted(() => {
  props.activeStore.refreshDelegatorValidators()
  props.activeStore.refreshActiveValidators()
  props.activeStore.refreshInactiveValidators()
})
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
