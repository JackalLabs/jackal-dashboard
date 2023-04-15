<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container">
      <main>
        <h1>Governance</h1>

        <ul role="tablist" aria-labelledby="tablabel" class="automatic">
          <li><button
            id="live-tab"
            class="primary-btn"
            type="button"
            role="tab"
            aria-selected="true"
            aria-controls="livetabpanel"
            @click="changeActiveTab($event.currentTarget)"
          >
            <h2>Current Proposals</h2>
          </button></li>
          <li><button
            id="completed-tab"
            class="primary-btn"
            type="button"
            role="tab"
            aria-selected="false"
            aria-controls="completedtabpanel"
            tabindex="-1"
            @click="changeActiveTab($event.currentTarget)"
          >
            <h2>Completed Proposals</h2>
          </button></li>
          <li class="spacer" role="presentation" aria-hidden="true"><!-- leave empty as last item--></li>
        </ul>

        <div
          id="livetabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="live-tab"
          v-if="data.currentTab.value === 'livetabpanel'"
        >
          <ul class="tiles current-props">
            <PropSummaryTile
              v-for="(prop, index) in Object.values(data.activeProps)"
              :key="index"
              :proposal="prop"
            />
          </ul>
        </div>

        <div
          id="completedtabpanel"
          role="tabpanel"
          tabindex="0"
          aria-labelledby="completed-tab"
          v-if="data.currentTab.value === 'completedtabpanel'"
        >
          <ul class="tiles completed-props">
            <PropSummaryTile
              v-for="(prop, index) in Object.values(data.completedProps)"
              :key="index"
              :proposal="prop"
            />
          </ul>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { IPropDetailsMap } from 'jackal.js/dist/interfaces'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { toggleAriaSelected } from '@/helpers/util'
import PropSummaryTile from '@/components/Tiles/PropSummaryTile.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  activeProps: IPropDetailsMap,
  completedProps: IPropDetailsMap,
  currentTab: Ref<string>,
  currentTabParentId: Ref<string>,
  detailsOpen: Ref<boolean>
}

const data: IDataStore = {
  activeProps: await props.activeStore.globalGov.getAllPropDetailsInStatusMap('VOTING'),
  completedProps: await props.activeStore.globalGov.getAllCompletedPropDetailsMap(),
  currentTab: ref('livetabpanel'),
  currentTabParentId: ref('live-tab'),
  detailsOpen: ref(false)
}

function openDetails () {
  data.detailsOpen.value = true
}

function changeActiveTab (target: any): void {
  if (data.currentTabParentId.value === target.id) {
    // do nothing
  } else {
    toggleAriaSelected(document.getElementById(data.currentTabParentId.value) as HTMLElement)
    toggleAriaSelected(target as HTMLElement)
    data.currentTab.value = target.getAttribute('aria-controls')
    data.currentTabParentId.value = target.id
  }
}

onMounted(() => {
  while (!props.activeStore) {
    continue
  }
})
</script>

<style lang="scss"></style>
