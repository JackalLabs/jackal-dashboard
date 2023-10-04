<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <template v-if="!data.raw.value.length">
      <div class="main-container">
        <main>
          <h1>Network Storage Providers List</h1>
          <p>Initialize?</p>
          <button class="primary-btn" @click="buildProviderList">Run</button>
        </main>
      </div>
    </template>

    <template v-else>
      <div class="main-container">
        <main>
          <h1>Network Storage Providers List</h1>
          <h2>Filter Key(s) : "{{ providerVersions }}"</h2>
          <button class="primary-btn" @click="buildProviderList">
            Refresh
          </button>
          <h2>Verified Providers</h2>
          <table>
            <tr>
              <th>URL (ip value)</th>
              <th>Version</th>
            </tr>
            <tr v-for="(provider, index) in data.verified.value" :key="index">
              <td>{{ provider.ip }}</td>
              <td>{{ provider.version }}</td>
            </tr>
          </table>

          <h2>Filtered Providers</h2>
          <ul>
            <li v-for="(provider, index) in data.filtered.value" :key="index">
              {{ provider.ip }}
            </li>
          </ul>

          <h2>All Providers</h2>
          <h3>
            Network Max:
            {{ condenseStorageNumbers(data.networkMax.value) }}
          </h3>
          <h3>
            Network Used:
            {{ condenseStorageNumbers(data.networkUsed.value) }}
          </h3>
          <table>
            <tr>
              <th>URL (ip value)</th>
              <th>Space Used</th>
              <th>Space Share</th>
              <th>Burned Contracts</th>
            </tr>
            <tr v-for="(provider, index) in data.raw.value" :key="index">
              <td>{{ provider.ip }}</td>
              <td>
                {{ condenseStorageNumbers(provider.spaceUsed) }}
              </td>
              <td>
                {{
                  (
                    (provider.spaceUsed / data.networkUsed.value) *
                    100
                  ).toLocaleString(undefined, {
                    maximumFractionDigits: 2
                  })
                }}
                %
              </td>
              <td>{{ provider.burnedContracts }}</td>
            </tr>
          </table>
        </main>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type { IMiner } from '@jackallabs/jackal.js'
  import { FileIo } from '@jackallabs/jackal.js'
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import { triggerLoadingEvent } from '@/helpers/eventBus'
  import { providerVersions } from '@/helpers/globals'
  import { condenseStorageNumbers } from '@/helpers/util'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface ISpaceUsedMiner extends IMiner {
    spaceUsed: number
  }

  interface IVersionMiner extends IMiner {
    version: string
  }

  interface IDataStore {
    filtered: Ref<IMiner[]>
    raw: Ref<ISpaceUsedMiner[]>
    verified: Ref<IVersionMiner[]>
    networkMax: Ref<number>
    networkUsed: Ref<number>
  }

  const data: IDataStore = {
    filtered: ref([]),
    raw: ref([]),
    verified: ref([]),
    networkMax: ref(0),
    networkUsed: ref(0)
  }

  async function buildProviderList() {
    triggerLoadingEvent('Loading Providers')
    const { filtered, raw, verified } = await FileIo.checkProviders(
      props.activeStore.globalWallet,
      providerVersions
    )
    data.filtered.value = filtered
    data.verified.value = await Promise.all(
      verified.map(async (item) => {
        return {
          ...item,
          version:
            (await fetch(`${item.ip}/version`).then((res) => res.json()))
              .version || ''
        }
      })
    )

    const tmp = await Promise.all(
      raw.map(async (item) => {
        return {
          ...item,
          spaceUsed: await findStored(item)
        }
      })
    )
    data.raw.value = tmp.sort((a, b) => b.spaceUsed - a.spaceUsed)

    // await setDelay(500)
    triggerLoadingEvent()
  }

  async function findStored(provider: IMiner) {
    const resp = await props.activeStore.globalWallet
      .getProtoHandler()
      .storageQuery.queryFreespace({ address: provider.address })
    const { space } = resp.value

    const used = Number(provider.totalspace) - Number(space) || 0
    data.networkMax.value += Number(provider.totalspace)
    data.networkUsed.value += used
    return used
  }
</script>

<style lang="scss">
  .primary-btn {
    padding: 0.5rem 2rem;
    margin: 0.2rem;
    border-radius: 0.5rem;
    // border: 1px solid #040D21; in app.vue
    background-color: #258181;
    color: #ffffff;
    font-weight: bold;
    border: 1px solid transparent;
  }

  .primary-btn:hover {
    cursor: pointer;
    // background-color: #0B152C; in appvue
    border: 1px solid #078286;
  }
</style>
