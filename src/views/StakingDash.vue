<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />

    <div class="main-container tabs">
      <main>
        <h1 id="tablabel">Staking</h1>
        <ul
          v-if="props.activeStore.selectedWallet !== ''"
          class="tiles staking"
        >
          <li class="tile">
            <StakingPanel
              :jklAmount="data.stakedTotal.value"
              :jklPrice="data.jklPrice"
              :panelLabel="'Total Staked'"
            />
          </li>
          <li class="tile">
            <StakingPanel
              :buttonLabel="'Claim'"
              :func="claimAllRewards"
              :jklAmount="rewardsTotal"
              :jklPrice="data.jklPrice"
              :panelLabel="'Claimable Rewards'"
            />
          </li>
        </ul>
        <ul aria-labelledby="tablabel" class="automatic" role="tablist">
          <li>
            <button
              id="all-active-tab"
              aria-controls="allactivetabpanel"
              aria-selected="true"
              class="primary-btn"
              role="tab"
              tabindex="-1"
              type="button"
              @click="changeActiveTab($event.currentTarget)"
            >
              <h2>All Active Validators</h2>
            </button>
          </li>
          <li v-if="props.activeStore.globalWallet.traits">
            <button
              id="staked-tab"
              aria-controls="stakedtabpanel"
              aria-selected="false"
              class="primary-btn"
              role="tab"
              type="button"
              @click="changeActiveTab($event.currentTarget)"
            >
              <h2>My Staked Validators</h2>
            </button>
          </li>
          <li>
            <button
              id="all-inactive-tab"
              aria-controls="allinactivetabpanel"
              aria-selected="false"
              class="primary-btn"
              role="tab"
              tabindex="-1"
              type="button"
              @click="changeActiveTab($event.currentTarget)"
            >
              <h2>All Inactive Validators</h2>
            </button>
          </li>
<!--          <li aria-hidden="true" class="spacer" role="presentation">-->
<!--            &lt;!&ndash; leave empty as last item&ndash;&gt;-->
<!--          </li>-->
        </ul>
        <div
          v-if="data.currentTab.value === 'allactivetabpanel'"
          id="allactivetabpanel"
          aria-labelledby="all-active-tab"
          class="validators"
          role="tabpanel"
          tabindex="0"
        >
          <ul v-if="data.loadDone.value" class="tiles all-active-vals">
            <ValidatorSummary
              v-for="(val, index) of Object.values(
                props.activeStore.getActiveValidators()
              )"
              :key="index"
              :activeStore="props.activeStore"
              :row="index + 1"
              :validator="val"
            />
          </ul>
        </div>
        <div
          v-if="data.currentTab.value === 'stakedtabpanel'"
          id="stakedtabpanel"
          aria-labelledby="staked-tab"
          class="validators"
          role="tabpanel"
          tabindex="0"
        >
          <p
            v-if="data.loadDone.value && !Object.keys(props.activeStore.getDelegatorValidators()).length"
          >
            No currently staked validators to display!
      </p>
          <ul v-if="data.loadDone.value" class="tiles staked-vals">
            <ValidatorSummary
              v-for="(val, index) of Object.values(
                props.activeStore.getDelegatorValidators()
              )"
              :key="index"
              :activeStore="props.activeStore"
              :row="index + 1"
              :validator="val"
            />
          </ul>
        </div>
        <div
          v-if="data.currentTab.value === 'allinactivetabpanel'"
          id="allinactivetabpanel"
          aria-labelledby="all-inactive-tab"
          class="validators"
          role="tabpanel"
          tabindex="0"
        >
          <ul v-if="data.loadDone.value" class="tiles all-inactive-vals">
            <ValidatorSummary
              v-for="(val, index) of Object.values(
                props.activeStore.getInactiveValidators()
              )"
              :key="index"
              :activeStore="props.activeStore"
              :row="index + 1"
              :validator="val"
            />
          </ul>
        </div>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { computed, onBeforeMount, ref, watch } from 'vue'
  import StakingPanel from '@/components/Governance/StakingPanel.vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { toggleAriaSelected } from '@/helpers/util'
  import ValidatorSummary from '@/components/Governance/ValidatorSummary.vue'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    loadDone: Ref<boolean>
    currentTab: Ref<string>
    currentTabParentId: Ref<string>
    jklPrice: number
    stakedTotal: Ref<number>
    claimableTotals: Ref<{ [key: string]: number }>
  }

  const data: IDataStore = {
    loadDone: ref(false),
    currentTab: ref('allactivetabpanel'),
    currentTabParentId: ref('all-active-tab'),
    jklPrice: await props.activeStore.getJklPrice(),
    stakedTotal: ref(0),
    claimableTotals: ref({})
  }

  const rewardsTotal = computed(() => {
    return Object.values({ ...data.claimableTotals.value }).reduce(
      (acc, curr) => (acc += curr),
      0
    )
  })

  watch(
    () => props.activeStore.selectedWallet,
    (newWallet) => {
      if (newWallet === '') {
        withoutWallet()
      } else {
        withWallet()
      }
    }
  )

  function changeActiveTab(target: any): void {
    if (data.currentTabParentId.value === target.id) {
      // do nothing
    } else {
      toggleAriaSelected(
        document.getElementById(data.currentTabParentId.value) as HTMLElement
      )
      toggleAriaSelected(target as HTMLElement)
      data.currentTab.value = target.getAttribute('aria-controls')
      data.currentTabParentId.value = target.id
    }
  }

  async function claimAllRewards() {
    try {
      triggerLoadingEvent('Claiming All Rewards')
      await props.activeStore.globalGov.claimDelegatorRewards(
        Object.keys(props.activeStore.getDelegatorValidators())
      )
      await props.activeStore.refreshMyStakingRewards()
      data.claimableTotals.value = props.activeStore.getAllMyRewards()
      console.log('rewardsTotal', rewardsTotal)
      triggerLoadingEvent()
      triggerAlertsEvent('Claiming successful', false)
    } catch (err) {
      triggerLoadingEvent()
      triggerAlertsEvent('Claiming failed', true)
      alert(err)
    }
  }

  async function withWallet() {
    await props.activeStore.refreshDelegatorValidators()
    await props.activeStore.refreshActiveValidators()
    await props.activeStore.refreshInactiveValidators()

    data.stakedTotal.value = await props.activeStore.getTotalStaked()
    data.claimableTotals.value = props.activeStore.getAllMyRewards()
  }

  async function withoutWallet() {
    await props.activeStore.refreshPublicActiveValidators()
    await props.activeStore.refreshPublicInactiveValidators()

    data.stakedTotal.value = 0
    data.claimableTotals.value = {}
  }

  onBeforeMount(async () => {
    if (props.activeStore.selectedWallet === '') {
      await withoutWallet()
    } else {
      await withWallet()
    }
    data.loadDone.value = true
  })
</script>

<style lang="scss"></style>
