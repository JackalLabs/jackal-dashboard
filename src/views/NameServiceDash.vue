<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container tabs">
      <main>
        <h1 id="tablabel">Retriever Name Service</h1>
        <ul aria-labelledby="tablabel" class="automatic" role="tablist">
          <li>
            <button
              id="market-tab"
              aria-controls="markettabpanel"
              aria-selected="true"
              class="primary-btn"
              role="tab"
              type="button"
              @click="changeActiveTab($event.currentTarget)"
            >
              <span aria-hidden="true" class="icon">
                <component :is="miscSvgList.market" />
              </span>
              <h2>RNS Marketplace</h2>
            </button>
          </li>
          <li v-if="props.activeStore.selectedWallet">
            <button
              id="owned-tab"
              aria-controls="ownedtabpanel"
              aria-selected="false"
              class="primary-btn"
              role="tab"
              tabindex="-1"
              type="button"
              @click="changeActiveTab($event.currentTarget)"
            >
              <span aria-hidden="true" class="icon">
                <component :is="miscSvgList.vault" />
              </span>
              <h2>My RNS Vault</h2>
            </button>
          </li>
<!--          <li aria-hidden="true" class="spacer" role="presentation">-->
<!--            &lt;!&ndash; leave empty as last item&ndash;&gt;-->
<!--          </li>-->
        </ul>
        <div
          v-if="data.currentTab.value === 'markettabpanel'"
          id="markettabpanel"
          aria-labelledby="market-tab"
          role="tabpanel"
          tabindex="0"
        >
          <ul class="tiles rns">
            <RnsMarketTile
              v-for="(name, index) in forSaleRnsNames"
              :key="index"
              :activeStore="props.activeStore"
              :build="buildNames"
              :jklPrice="data.jklPrice"
              :meta="rns.forSaleRns.value[name]"
            />
          </ul>
        </div>
        <div
          v-if="
            data.currentTab.value === 'ownedtabpanel' &&
            props.activeStore.selectedWallet
          "
          id="ownedtabpanel"
          aria-labelledby="owned-tab"
          role="tabpanel"
          tabindex="0"
        >
          <template v-if="!props.activeStore.globalWallet.getRnsInitStatus()">
            <p>Initialize Service?</p>
            <button class="primary-btn" @click="initRNS">Run</button>
          </template>
          <template v-else>
            <button class="primary-btn register" @click="openRegistration">
              Register
            </button>
            <ul class="tiles rns">
              <template v-if="data.freeRns.value">
                <RnsOwnedTile
                  :activeStore="props.activeStore"
                  :build="buildNames"
                  :listed="false"
                  :meta="data.freeRns.value"
                />
              </template>
              <RnsOwnedTile
                v-for="(name, index) in boughtRnsNames"
                :key="index"
                :activeStore="props.activeStore"
                :build="buildNames"
                :listed="!!rns.forSaleRns.value[`${name}.jkl`]"
                :meta="rns.boughtRns.value[name]"
              />
            </ul>
          </template>
        </div>
      </main>
    </div>
    <RnsPurchaseModal v-if="data.purchasing.value" :func="registerRns" />
  </div>
</template>

<script lang="ts" setup>
  import RnsPurchaseModal from '@/components/Modals/RnsPurchaseModal.vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type { Ref } from 'vue'
  import { computed, onMounted, ref, watch } from 'vue'
  import type {
    IRnsExpandedForSaleHashMap,
    IRnsExpandedItem,
    IRnsOwnedHashMap,
    IRnsRegistrationItem
  } from '@jackallabs/jackal.js'
  import {
    sortReversed,
    sortStandard,
    toggleAriaSelected
  } from '@/helpers/util'
  import { miscSvgList } from '@/helpers/globals'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import RnsOwnedTile from '@/components/Tiles/RnsOwnedTile.vue'
  import RnsMarketTile from '@/components/Tiles/RnsMarketTile.vue'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IRnsStore {
    boughtRns: Ref<IRnsOwnedHashMap>
    forSaleRns: Ref<IRnsExpandedForSaleHashMap>
  }

  interface IDataStore {
    freeRns: Ref<IRnsExpandedItem>
    sortByAlpha: Ref<boolean>
    placeholder: string[]
    currentTab: Ref<string>
    currentTabParentId: Ref<string>
    bootDone: Ref<boolean>
    purchasing: Ref<boolean>
    jklPrice: number
  }

  const rns: IRnsStore = {
    boughtRns: ref({}),
    forSaleRns: ref({})
  }
  const data: IDataStore = {
    freeRns: ref(rns.boughtRns.value.free),
    sortByAlpha: ref(true),
    placeholder: ['a', 'b', 'c'],
    currentTab: ref('markettabpanel'),
    currentTabParentId: ref('market-tab'),
    bootDone: ref(false),
    purchasing: ref(false),
    jklPrice: await props.activeStore.getJklPrice()
  }

  const boughtRnsNames = computed(() => {
    const { free, ...bought } = rns.boughtRns.value
    const boughtKeys = Object.keys(bought)
    return data.sortByAlpha.value
      ? boughtKeys.sort(sortStandard)
      : boughtKeys.sort(sortReversed)
  })
  const forSaleRnsNames = computed(() => {
    const forSaleKeys = Object.keys(rns.forSaleRns.value)
    return data.sortByAlpha.value
      ? forSaleKeys.sort(sortStandard)
      : forSaleKeys.sort(sortReversed)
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

  function openRegistration() {
    data.purchasing.value = true
  }

  async function initRNS() {
    const msg = props.activeStore.globalRns.makeRnsInitMsg()
    const resp = await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster([msg], {})
    if (resp.code === 0) {
      triggerAlertsEvent(`RNS initiation successful, please wait`, false)
    } else {
      triggerAlertsEvent(`RNS initiation failed, error reported: ${resp.rawLog}`, true)
    }
    await bootRNS()
    props.activeStore.globalWallet.setRnsInitStatus(true)
  }

  async function bootRNS() {
    await buildNames()
    data.freeRns.value = rns.boughtRns.value.free
    props.activeStore.setPrimaryRns(data.freeRns.value?.name)
    data.bootDone.value = true
  }

  async function buildNames() {
    rns.boughtRns.value = await props.activeStore.getAllOwnedRnsNames()
    rns.forSaleRns.value = await props.activeStore.getAllForSaleRnsNames()
  }

  function changeActiveTab(target: any): void {
    if (data.currentTabParentId.value === target.id) {
      /* do nothing */
    } else {
      toggleAriaSelected(
        document.getElementById(data.currentTabParentId.value) as HTMLElement
      )
      toggleAriaSelected(target as HTMLElement)
      data.currentTab.value = target.getAttribute('aria-controls')
      data.currentTabParentId.value = target.id
    }
  }

  async function registerRns(regBundle: IRnsRegistrationItem) {
    // if (await props.activeStore.globalRns.findMatchingAddress(regBundle?.nameToRegister || 'jackal')) {
    //   alert('Name Already Registered!')
    //   return
    // }
    data.purchasing.value = false
    if (!regBundle) {
      triggerAlertsEvent('RNS Registration Cancelled', true)
      return
    } else if (
      !regBundle.data ||
      !regBundle.nameToRegister ||
      !regBundle.yearsToRegister
    ) {
      triggerAlertsEvent('RNS Registration Incomplete, Aborting...', true)
      return
    } else {
      if (
        await props.activeStore.globalRns.findMatchingAddress(
          regBundle.nameToRegister
        )
      ) {
        alert('Name Already Registered!')
        return
      }
      triggerLoadingEvent('Registering New RNS')
      const msg = props.activeStore.globalRns.makeNewRegistrationMsg(regBundle)
      await props.activeStore.globalWallet
        .getProtoHandler()
        .debugBroadcaster([msg], {})
        .catch((err) => {
          console.error(err)
          triggerLoadingEvent()
        })
      triggerLoadingEvent()
      await buildNames()
    }
  }

  async function withWallet() {
    if (props.activeStore.globalWallet.getRnsInitStatus()) {
      await bootRNS()
    }
  }

  async function withoutWallet() {
    rns.forSaleRns.value = await props.activeStore.getBasicForSaleRnsNames()
  }

  onMounted(async () => {
    triggerLoadingEvent('Loading Retriever Name Service')
    while (!props.activeStore) {
      /** continue */
    }
    if (props.activeStore.selectedWallet === '') {
      await withoutWallet()
    } else {
      await withWallet()
    }
    triggerLoadingEvent()
  })
</script>

<style lang="scss">
  td {
    position: relative;
  }

  [role='tabpanel'] {
    margin-top: 2rem;
  }

  ul.rns {
    display: flex;
    flex-flow: row;
    flex-wrap: wrap;
  }

  ul.rns > li {
    position: relative;
    padding: 0;
    border: 2px solid rgba(59, 78, 111, 0.5);
    flex: 1 1 auto;
    max-width: 33%;
  }

  ul.rns > li h3 {
    text-transform: none;
    line-height: 1;
    margin: 0;
    padding: 0.5rem 2rem 0.25rem 0.75rem;
    text-align: left;
    hyphens: auto;
    background: rgba(59, 78, 111, 0.5);
    border-top-left-radius: 0.25em;
    border-top-right-radius: 0.25em 0.5em;
    overflow: hidden;
    line-height: 1;
    color: var(--clr-white);
    min-height: 2.35em;
    line-height: 1.25;

    overflow-wrap: break-word;
    word-wrap: break-word;

    -ms-word-break: break-all;
    /* This is the dangerous one in WebKit, as it breaks things wherever */
    word-break: break-all;
    /* Instead use this non-standard one: */
    word-break: break-word;

    /* Adds a hyphen where the word breaks, if supported (No Blink) */
    -ms-hyphens: auto;
    -moz-hyphens: auto;
    -webkit-hyphens: auto;
    hyphens: auto;
  }

  ul.rns li .disclosure-container {
    position: absolute;
    top: 0;
    right: 0;
  }

  ul.rns li .disclosure-toggle {
    /* marketplace "in" header */
    position: absolute;
    top: 2px;
    right: -6px;
    transform: rotate(90deg);
    color: var(--clr-white);
  }

  ul.rns li .disclosure-toggle:focus {
    border-top-left-radius: 0.5em;
  }

  ul.rns > li p span {
    display: inline-block;
  }

  ul.rns li .padding {
    padding: 0 1em;
  }

  ul.rns li .buttons {
    padding: 0 0 1em;
  }

  [role='tabpanel'] .primary-btn,
  [curr-mode='light'] [role='tabpanel'] .primary-btn {
    background: var(--clr-blue-tiffany);
    color: var(--clr-white);
    padding: 0.5rem;
    margin: 0.5em;
  }

  [role='tabpanel'] .primary-btn.register {
    background: rgba(59, 78, 111, 0.5);
    border-radius: 2px;
    color: var(--clr-white);
    margin: 0.5em 0em 1em;
    border: 2px solid var(--clr-blue-cadet);
    border-radius: 0.25em;
  }

  [curr-mode='light'] .rns-owned h3 {
    border: none;
  }

  [curr-mode='light'] .rns-market .primary-btn {
    color: var(--clr-white);
  }
</style>
