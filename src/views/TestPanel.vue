<template>
<div class="panel">
  <div class="topbar">
    <TopInfoBar v-if="showTopMenu" :activeStore="props.activeStore" :components="topBarElements" />
  </div>
  <div class="app-content-heading">
    <h1>
      [Test Panel]
    </h1>
  </div><!-- /.app-content-heading -->
  <div class="workArea">
    <div class="toggles">
      <button @click="triggerProgressEvent">Hide/Show Progress Bar</button>
      <!--    <button @click="updateShowTopMenu">Hide/Show Top Menu</button>-->
      <button @click="updateShowTopMenu">Hide/Show Top Menu</button>
      <button @click="updateShowRightMenu">Hide/Show Storage Menu</button>
      <button @click="triggerAlertsEvent(failureMessage, true)">Hide/Show Failure Alert</button>
      <button @click="triggerAlertsEvent(successMessage, false)">Hide/Show Success Alert</button>

    </div>
    <StorageMenu :activeStore="props.activeStore" />
  </div>

</div>
</template>

<script setup lang="ts">
import { Ref, ref } from 'vue'
import StorageMenu from '@/components/Storage/StorageMenu.vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import useEventsBus from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()
const emit = defineEmits(['alertsTest', 'progressTest'])

const showTopMenu: Ref<boolean> = ref(false)
const showRightMenu: Ref<boolean> = ref(true)
const showFailureAlert: Ref<boolean> = ref(false)
const showshowSuccessAlert: Ref<boolean> = ref(false)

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


function updateProgressBar () {
  emit('progressTest')
}
function updateShowTopMenu () {
  showTopMenu.value = !showTopMenu.value
}
function updateShowRightMenu () {
  showRightMenu.value = !showRightMenu.value
}
function updateShowFailureAlert () {
  showshowSuccessAlert.value = !showshowSuccessAlert.value
  showFailureAlert.value = !showFailureAlert.value
  emit('alertsTest', { message: failureMessage, error: true, active: showshowSuccessAlert.value })
}
function updateShowSuccessAlert () {
  showFailureAlert.value = !showFailureAlert.value
  showshowSuccessAlert.value = !showshowSuccessAlert.value
  emit('alertsTest', { message: successMessage, error: false, active: showshowSuccessAlert.value })
}
</script>

<style scoped lang="scss">
.panel {
  height: 100%;
  width: 100%;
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
}
</style>
