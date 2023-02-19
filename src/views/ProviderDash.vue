<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <template v-if="!data.raw.value.length">
      <div class="main-container">
        <main>
          <h1>Network Storage Providers List</h1>
          <p>Initialize?</p>
          <button @click="buildProviderList">Run</button>
        </main>
      </div>
    </template>

    <template v-else>
      <div class="main-container">
        <main>
          <h1>Network Storage Providers List</h1>
          <h2>Filter Key(s) : "{{ providerVersions }}"</h2>
          <button @click="buildProviderList">Refresh</button>
          <h2>Verified Providers</h2>
          <ul>
            <li v-for="(provider, index) in data.verified.value" :key="index">
              {{ provider.ip }}
            </li>
          </ul>
          <h2>Filtered Providers</h2>
          <ul>
            <li v-for="(provider, index) in data.filtered.value" :key="index">
              {{ provider.ip }}
            </li>
          </ul>
          <h2>All Providers</h2>
          <table>
            <tr>
              <th>URL (ip value)</th>
              <th>Burned Contracts</th>
            </tr>
            <tr v-for="(provider, index) in data.raw.value" :key="index">
              <td>{{ provider.ip }}</td>
              <td>{{ provider.burnedContracts }}</td>
            </tr>
          </table>
        </main>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type {
  IMiner,
} from 'jackal.js/dist/interfaces'
import { FileIo } from 'jackal.js'
import type { Ref } from 'vue'
import { ref } from 'vue'
import { triggerLoadingEvent } from '@/helpers/eventBus'
import { setDelay } from '@/helpers/util'
import { providerVersions } from '@/helpers/globals'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  filtered: Ref<IMiner[]>,
  raw: Ref<IMiner[]>,
  verified: Ref<IMiner[]>,
}

const data: IDataStore = {
  filtered: ref([]),
  raw: ref([]),
  verified: ref([]),
}

async function buildProviderList () {
  triggerLoadingEvent('Loading Providers')
  const { filtered, raw, verified } = await FileIo.checkProviders(
    props.activeStore.globalWallet,
    providerVersions
  )
  data.filtered.value = filtered
  data.raw.value = raw
  data.verified.value = verified
  await setDelay(500)
  triggerLoadingEvent()
}
</script>

<style lang="scss">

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
