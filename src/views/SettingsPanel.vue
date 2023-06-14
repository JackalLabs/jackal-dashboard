<template>
  <div class="template-container settings">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div v-if="data.loadDone.value" class="main-container">
      <main>
        <template
          v-if="!props.activeStore.selectedWallet"
        >
          <h1>Active Wallet Required</h1>
        </template>

        <template
          v-else
        >
          <form>
            <div class="jkl-grid-group">
              <div class="jkl-grid-half">
                <fieldset class="box">
                  <legend>
                    <h1>Persistent Dashboard Settings</h1>
                  </legend>

                  <label for="rns"> Display Address </label>
                  <select id="rns" v-model="data.rns">
                    <option value="">None</option>
                    <option
                      v-for="(rns, y) in Object.values(data.ownedRns.value)"
                      :key="y"
                      :value="rns.name"
                    >
                      {{ rns.name }}
                    </option>
                  </select>

                  <label for="provider"> Default Provider </label>
                  <select id="provider" v-model="data.provider">
                    <option value="">None</option>
                    <option
                      v-for="(miner, y) in data.verifiedProviders.value"
                      :key="y"
                      :value="miner.ip"
                    >
                      {{ miner.ip.substring(8) }}
                    </option>
                  </select>

                  <div class="button-bar">
                    <button class="submit-btn" @click.prevent="save">Save</button>
                  </div>
                </fieldset>
              </div>
            </div>
          </form>
          <button class="primary-btn alt" @click.prevent="purge">(Danger) Purge Storage Account</button>
        </template>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { onMounted, ref } from 'vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import type { IMiner, IRnsOwnedHashMap } from 'jackal.js'
  import { FileIo } from 'jackal.js'
  import { providerVersions } from '@/helpers/globals'
  import {
    readLocalStorage,
    resetLocalStorage,
    writeLocalStorage
  } from '@/helpers/util'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    loadDone: Ref<boolean>
    rns: string
    provider: string
    verifiedProviders: Ref<IMiner[]>
    ownedRns: Ref<IRnsOwnedHashMap>
  }

  const data: IDataStore = {
    loadDone: ref(false),
    rns: readLocalStorage(props.activeStore.globalWallet.getJackalAddress()) || '',
    provider: readLocalStorage('defaultProvider') || '',
    verifiedProviders: ref([]),
    ownedRns: ref({})
  }

  function save(): void {
    resetLocalStorage()
    if (data.rns.length) {
      props.activeStore.setPrimaryRns(data.rns)
      writeLocalStorage(props.activeStore.globalWallet.getJackalAddress(), data.rns)
    }
    if (data.provider.length) {
      if (!props.activeStore.globalFileIo) {
        throw new Error('Wallet must be connected first!')
      }
      props.activeStore.globalFileIo.forceProvider({
        address: '',
        ip: data.provider,
        totalspace: '',
        burnedContracts: '',
        creator: '',
        keybaseIdentity: '',
        authClaimers: []
      })
      writeLocalStorage('defaultProvider', data.provider)
    }
    triggerAlertsEvent('Changes Saved!', false)
  }

  async function buildProviderList(): Promise<IMiner[]> {
    const { verified } = await FileIo.checkProviders(
      props.activeStore.globalWallet,
      providerVersions
    )
    return verified
  }

  async function buildSortedProviders() {
    const base = await buildProviderList()
    return base.sort((a: IMiner, b: IMiner) => {
      return a.ip.toLowerCase().localeCompare(b.ip.toLowerCase())
    })
  }

  async function purge() {
    await props.activeStore.globalFileIo?.deleteHome()
    triggerAlertsEvent('Purged!', false)
  }

  onMounted(async () => {
    triggerLoadingEvent('Loading Settings Management')
    const names = props.activeStore.getAllOwnedRnsNames()
    const providers = buildSortedProviders()
    data.verifiedProviders.value = await providers
    data.ownedRns.value = await names
    data.loadDone.value = true
    triggerLoadingEvent()
  })
</script>

<style lang="scss">
/* Erin copypasta */
.primary-btn.alt {
  background: darkred;
  color: var(--clr-white);
  margin: 0 0 0 0.5em;
  border: 2px solid var(--clr-blue-cadet);
  border-radius: 0.25em;
}
</style>
