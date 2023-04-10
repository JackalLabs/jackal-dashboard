<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container">
      <main>
        <h1>Settings</h1>
        <h2>Work In Progress</h2>
        <ul class="settings">
          <li>
            <label for="rns">
              Display Address:
            </label>
            <input id="rns" v-model="data.rns">
          </li>
          <li>
            <label for="provider">
              Default Provider:
            </label>

<!--            TODO - update jackal.js to expose providers-->
<!--            <select-->
<!--              id="provider"-->
<!--              v-model="data.provider"-->
<!--            >-->
<!--              <option -->
<!--                v-for="(year, y) in props.activeStore.globalFileIo"-->
<!--                :key="y"-->
<!--                :value="year"-->
<!--              >-->
<!--                {{  }}-->
<!--              </option>-->
<!--            </select>-->

            <input id="provider" v-model="data.provider">
          </li>
        </ul>
        <button @click="save">
          Save
        </button>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  rns: string
  provider: string
}

const data: IDataStore = {
  rns: '',
  provider: ''
}

function save () {
  if (data.rns.length) {
    props.activeStore.setPrimaryRns(data.rns)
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
  }
}

</script>

<style scoped lang="scss">
.settings li input {
  background: var(--clr-independence);
  border: 2px solid var(--clr-white);
  transition: .25s;
  color: var(--clr-white);
}
</style>
