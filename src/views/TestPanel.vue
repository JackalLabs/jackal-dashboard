<template>
<div class="panel">
  <div class="topbar">
    <Breadcrumbs v-if="showBreadcrumbs" />
  </div>
  <div class="workArea">
    <div class="toggles">
      <button @click="updateProgressBar">Hide/Show Progress Bar</button>
      <!--    <button @click="updateShowTopMenu">Hide/Show Top Menu</button>-->
      <button @click="updateBreadcrumbs">Hide/Show Breadcrumbs</button>
      <button @click="updateShowRightMenu">Hide/Show Storage Menu</button>
      <button @click="updateShowFailureAlert">Hide/Show Failure Alert</button>
      <button @click="updateShowSuccessAlert">Hide/Show Success Alert</button>

    </div>
    <StorageMenu :activeStore="props.activeStore"/>
  </div>

</div>
</template>

<script setup lang="ts">
import { Ref, ref } from 'vue'
import Breadcrumbs from '@/components/Storage/BreadcrumbBar.vue'
import StorageMenu from '@/components/Storage/StorageMenu.vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()
const emit = defineEmits(['alertsTest', 'progressTest'])

const showTopMenu: Ref<boolean> = ref(false)
const showBreadcrumbs: Ref<boolean> = ref(true)
const showRightMenu: Ref<boolean> = ref(true)
const showFailureAlert: Ref<boolean> = ref(false)
const showshowSuccessAlert: Ref<boolean> = ref(false)

const failureMessage = 'This is a Failure'
const successMessage = 'This is a Success'

function updateProgressBar () {
  emit('progressTest')
}
function updateShowTopMenu () {
  showTopMenu.value = !showTopMenu.value
}
function updateBreadcrumbs () {
  showBreadcrumbs.value = !showBreadcrumbs.value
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
