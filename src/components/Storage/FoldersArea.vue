<template>
  <ul class="tiles folders">
    <template v-if="dirs.length > 0">
      <FolderTile
        v-for="(dirName, index) of dirs"
        :key="index"
        :name="dirName"
        @click="openSubfolder(dirName)"
      />
    </template>
    <template v-else>
      <FolderTile
        class="placeholder"
        key="0"
        name="Create a folder"
        @click="wrappedCreateFolder"
      />
    </template>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import FolderTile from '@/components/Storage/FolderTile.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()

const dirs = computed(() => {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  return props.activeStore.currDir.getChildDirs() || []
})

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}

function openSubfolder (name: string) {
  const path = props.activeStore.getFileParent()
  props.activeStore.setCurrentFolder(path, name)
}
function wrappedCreateFolder () {
  props.activeStore.addAndOpenFolder()
}

</script>

<style lang="scss">
//.folders{
//  margin-left: 2rem;
//  display: flex;
//  flex-wrap: wrap;
//  // justify-content: space-evenly;
//  gap: 40px;
//  width: fit-content;
//}
//
//.info-text{
//  font-size: 1.2rem;
//  color: #757B87;
//  margin: auto;
//}

</style>
