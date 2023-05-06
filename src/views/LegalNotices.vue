<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
      <div class="main-container tabs">
        <main>
          <h1 id="tablabel">Legal Disclaimers</h1>



          <div role="tablist" aria-labelledby="tablabel" class="automatic">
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
            <button
              id="other-tab"
              class="primary-btn"
              type="button"
              role="tab"
              aria-selected="false"
              aria-controls="othertabpanel"
              tabindex="-1"
              @click="changeActiveTab('othertabpanel')"
            >
              <h2>Other (TBD)</h2>
            </button>
          </div>
          <div
            id="tactabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="tac-tab"
            v-if="data.currentTab.value === 'tactabpanel'"
            v-html="renderedTAC"
          ></div>
          <div
            id="othertabpanel"
            role="tabpanel"
            tabindex="0"
            aria-labelledby="other-tab"
            v-if="data.currentTab.value === 'othertabpanel'"
          >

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

import MarkdownIt from 'markdown-it'
import TAC from '../../public/legal/tac.txt?raw'

const md = new MarkdownIt()
const renderedTAC = md.render(TAC)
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
