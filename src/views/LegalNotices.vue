<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
      <div class="main-container tabs">
        <main>
          <h1 id="tablabel">Legal Disclaimers</h1>
          <ul role="tablist" aria-labelledby="tablabel" class="automatic">
            <li>
              <button
                id="tac-tab"
                class="primary-btn"
                type="button"
                role="tab"
                aria-selected="true"
                aria-controls="tactabpanel"
                @click="changeActiveTab('tactabpanel')"
              >
                <h2>Terms and Conditions</h2>
              </button>
            </li>
            <li class="spacer" role="presentation" aria-hidden="true"><!-- leave empty as last item--></li>
          </ul>
          <div
            id="tactabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="tac-tab"
            v-if="data.currentTab.value === 'tactabpanel'"
          >
            <TAC />
          </div>
        </main>
      </div>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { ref } from 'vue'
import type { Ref } from 'vue'

import TAC from '@/assets/md/legal/tac.md'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  currentTab: Ref<string>
}

const data: IDataStore = {
  currentTab: ref('tactabpanel')
}

function changeActiveTab (tab: string): void {
  data.currentTab.value = tab
}

</script>

<style lang="scss">

</style>
