<template>
  <div class="template-container settings">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div v-if="data.loadDone.value" class="main-container">
      <main>
        <h1>Settings</h1>

        <form>
          <div class="box">
         
              <h2>Work In Progress</h2>
           
            
              <div class="form-group">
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
              </div>

              <div class="form-group">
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
              </div>

              <div class="button-bar">
                <button @click="save" class="primary-btn">
                  Save
                </button>
              </div>
            </div>
        </form> 
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import { FileIo } from 'jackal.js'
import { providerVersions } from '@/helpers/globals'
import { readLocalStorage, resetLocalStorage, writeLocalStorage } from '@/helpers/util'
import type { IMiner } from 'jackal.js/dist/interfaces'
import type { IRnsOwnedHashMap } from 'jackal.js/dist/interfaces'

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

function save (): void {
  resetLocalStorage()
  if (data.rns.length) {
    props.activeStore.setPrimaryRns(data.rns)
    writeLocalStorage('defaultRns', data.rns)
  }
  if (data.provider.length) {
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
async function buildProviderList (): Promise<IMiner[]> {
  const { verified } = await FileIo.checkProviders(
    props.activeStore.globalWallet,
    providerVersions
  )
  return verified
}
async function buildSortedProviders () {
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

<style lang="scss">
.settings .box {
    display: inline-block;
    width: auto;
    padding:1em;
}

.settings .box h2 {
    padding:1em 0;
    margin:0;
}

.settings  form .form-group {
    display: block;
    margin:0 0 1em;
}

.settings  form .form-group label {
    display: block;
    padding: .5em 0
}

.settings  form .form-group select {
    display: block;
    width: 100%;
    background: var(--clr-independence);
    border-radius: .25em;
    color:var(--clr-white);
    padding:.25em;
    background-position:top left;
}


.settings .button-bar {
   text-align:right;
   display:block;
}


</style>
