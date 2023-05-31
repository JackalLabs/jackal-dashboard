<template>
  <div class="template-container settings">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div v-if="data.loadDone.value" class="main-container">
      <main>
        <h1>Settings</h1>
        <form>
          <div class="jkl-grid-group">
            <div class="jkl-grid-half">
              <fieldset  class="box">
                <legend><h2>Work In Progress</h2></legend>
                
                <label for="rns">
                  Display Address
                </label>
                
                <select
                  id="rns"
                  v-model="data.rns"
                >
                  <option value="">None</option>
                  <option
                    v-for="(rns, y) in Object.values(data.ownedRns.value)"
                    :key="y"
                    :value="rns.name"
                  >
                    {{ rns.name }}
                  </option>
                </select>

                <label for="provider">
                  Default Provider
                </label>

                <select
                  id="provider"
                  v-model="data.provider"
                >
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
                  <button @click="save" class="submit-btn">
                    Save
                  </button>
                </div>
              </fieldset>
            </div>
          </div>
        </form> 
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
  import { FileIo } from 'jackal.js'
  import { providerVersions } from '@/helpers/globals'
  import {
    readLocalStorage,
    resetLocalStorage,
    writeLocalStorage
  } from '@/helpers/util'
  import type { IMiner, IRnsOwnedHashMap } from 'jackal.js'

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
    rns: readLocalStorage('defaultRns') || '',
    provider: readLocalStorage('defaultProvider') || '',
    verifiedProviders: ref([]),
    ownedRns: ref({})
  }

  function save(): void {
    resetLocalStorage()
    if (data.rns.length) {
      props.activeStore.setPrimaryRns(data.rns)
      writeLocalStorage('defaultRns', data.rns)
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

<style lang="scss"></style>