<template>
  <div class="template-container legal">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container tabs">
      <main>
        <h1 id="tablabel">Legal Disclaimers</h1>
        <!-- <ul aria-labelledby="tablabel" class="automatic" role="tablist">
          <li>
            <button
              id="tac-tab"
              aria-controls="tactabpanel"
              aria-selected="true"
              class="primary-btn"
              role="tab"
              type="button"
              @click="changeActiveTab('tactabpanel')"
            >
              <h2>Terms and Conditions</h2>
            </button>
          </li>
          
        </ul> -->
        <div
          v-if="data.currentTab.value === 'tactabpanel'"
          id="tactabpanel"
          aria-labelledby="tac-tab"
          role="tabpanel"
          tabindex="0"
        >
          <TAC />
        </div>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import type { Ref } from 'vue'
  import { ref } from 'vue'

  // @ts-ignore
  import TAC from '@/assets/md/legal/tac.md'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    currentTab: Ref<string>
  }

  const data: IDataStore = {
    currentTab: ref('tactabpanel')
  }

  function changeActiveTab(tab: string): void {
    data.currentTab.value = tab
  }
</script>

<style lang="scss">


.template-container.legal .main-container {
  line-height:1.5;
}
ol li {padding-bottom:.5rem;}
[role="tabpanel"]:focus {outline:none; border:none;}
strong {font-weight:700;}
</style>
