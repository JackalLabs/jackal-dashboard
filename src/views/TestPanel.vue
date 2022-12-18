<template>
<div class="panel">
  <div class="topbar">
    <!-- <TopInfoBar v-if="showTopMenu" :activeStore="props.activeStore" :components="topBarElements" /> -->
    <TopInfoBar :activeStore="props.activeStore" :components="topBarElements" />
  </div>
  <main>
  <div class="app-content-heading">
    
    <h1>
      Test Panel
    </h1>
  </div><!-- /.app-content-heading -->
  <div class="workArea">
    <div class="contents">
      <div class="toggles">
        <button @click="triggerProgressEvent">Hide/Show Progress Bar</button>
        <!-- <button @click="updateShowTopMenu">Hide/Show Top Menu</button> -->
        <button @click="updateShowRightMenu">Hide/Show Storage Menu</button>
        <button @click="triggerAlertsEvent(failureMessage, true)">Hide/Show Failure Alert</button>
        <button @click="triggerAlertsEvent(successMessage, false)">Hide/Show Success Alert</button>

      </div>
      <hr />
      <div class="file-icons">
        <component
          v-for="(svg, index) in [...new Set(Object.values(fileSvgList))]"
          :key="index"
          :is="svg"
          class="svg"
        />
      </div>
      <div class="nav-icons">
        <component
          v-for="(svg, index) in [...new Set(Object.values(navSvgList))]"
          :key="index"
          :is="svg"
          class="svg"
        />
      </div>
      <div class="misc-icons">
        <component
          v-for="(svg, index) in [...new Set(Object.values(miscSvgList))]"
          :key="index"
          :is="svg"
          class="svg"
        />
      </div>
    </div>

    <StorageMenu :activeStore="props.activeStore" />
  </div>
</main>
</div>
</template>

<script setup lang="ts">
import { Ref, ref } from 'vue'
import StorageMenu from '@/components/Storage/StorageMenu.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'

import { fileSvgList, navSvgList, miscSvgList } from '@/helpers/globals'

const props = defineProps<{ activeStore: IPseudovuex }>()

const showTopMenu: Ref<boolean> = ref(false)
const showRightMenu: Ref<boolean> = ref(true)

const failureMessage = 'This is a Failure'
const successMessage = 'This is a Success'
const topBarElements: string[] = ['breadcrumbs']

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}
function triggerProgressEvent () {
  eventEmit('progress')
}

function updateShowTopMenu () {
  showTopMenu.value = !showTopMenu.value
}
function updateShowRightMenu () {
  showRightMenu.value = !showRightMenu.value
}
</script>

<style scoped lang="scss">
.panel {
  height: 100%;
  width: 100%;
  padding-bottom:200vh;
}
.workArea {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}
.toggles {
  width: 250px;
  display: flex;
  flex-direction: column;
  button {
    background:black;
  }
  
}
.svg {
  height: 64px;
  width: 64px;
}

</style>
