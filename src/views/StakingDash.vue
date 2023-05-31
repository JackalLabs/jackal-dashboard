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
              :jklAmount="rewardsTotal()"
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
  import { onBeforeMount, ref, watch } from 'vue'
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

  function rewardsTotal(): number {
    return Object.values({ ...data.claimableTotals.value }).reduce(
      (acc, curr) => (acc += curr),
      0
    )
  }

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

<style lang="scss">
  .tiles.staking {
    padding: 2em 0;
  }

  .tiles.staking > * {
    padding: 0;
    margin: 0;
    flex: 0 0 auto;
  }

  :root {
    --clr-text: #c0c5ce;
    --clr-text-bright: #e7e8ea;
    --clr-text-dark: #696f7c;
    --clr-app-bg: #04091c;
    --clr-box-bg: #0a0f26;
    --clr-box-border: #242a40;
  }

  .validators {
    margin: 1em 0 5em;
  }

  .validators .box {
    padding: 1em;
    text-align: left;
    position: relative;
  }

  .validators h3 {
    margin: 1em 0;
    padding: 0;
    text-transform: none !important;
    text-align: left;
    color: inherit;
  }

  [curr-mode='light'] .validators h3 {
    color: inherit;
  }

  .validators h3 .rank {
    font-size: 2rem;
    margin-right: 2px;
    color: inherit;
  }

  .validators h3 .header-icon {
    padding: 0 4px;
    color: inherit;
  }

  .validators h3 .header-icon svg {
    height: 1.5em;
    width: 1.5em;
    margin-right: 0.25em;
    color: inherit;
  }

  .validators h3 .header-text {
    font-size: 1.5em;
    color: inherit;
  }

  /* be careful!  nesting is important here.  done incorrectly, styles made bleed into disclosure content */
  .validators > ul {
    list-style-type: none;
    margin: 1em 0;
    padding: 0;
    display: flex;
    justify-content: flex-start;
    text-align: left;
  }

  .validators > ul ul {
    display: block;
  }

  .validators > ul > li {
    flex: 1 1 auto;
    text-align: left;
    max-width: 50%;
    margin-bottom: 1em;
  }

  .validators span {
    display: inline-block;
    vertical-align: middle;
  }

  .validators .staked-available .key {
    padding: 0.5em 0;
  }

  .validators .staked-available li {
    display: inline-block;
    margin-bottom: 0.5em;
  }

  .validators .staked-available li + li {
    margin-left: 1em;
  }

  .validators .staked-available .value {
    display: block;
  }

  .validators .staked-available .value {
    font-size: 1.5em;
    color: var(--clr-text-bright);
  }

  [curr-mode='light'] .validators .staked-available .value {
    color: inherit;
  }

  .validators .staked-available .value .unit {
    font-size: 0.75em;
    color: var(--clr-text);
  }

  [curr-mode='light'] .validators .staked-available .value .unit {
    color: inherit;
  }

  .validators .current-status {
  }

  .validators .current-status .key {
    color: var(--clr-text-dark);
    padding-right: 0.25em;
  }

  [curr-mode='light'] .validators .current-status .key {
    color: inherit;
  }

  .validators .disclosure-container {
    position: absolute;
    bottom: 0.5rem;
    right: 0.5rem;
  }

  .validators .disclosure-toggle {
    background: #1d243a;
    border-radius: 0.5em;
    width: 3rem;
    text-align: center;
    padding: 0.5rem 0;
  }

  [curr-mode='light'] .validators .disclosure-toggle {
    background: inherit;
  }

  .validators .disclosure-toggle svg {
    transform: rotate(90deg);
    display: inline;
    margin: 0;
    padding: 0;
  }
</style>
