<template>
  <ul>
    <template v-if="data.dirs.length > 0">
      <FolderTile
        v-for="(dirName, index) of data.dirs"
        :key="index"
        :name="dirName"
        @click="newLoc(dirName)"
      />
    </template>
    <template v-else>
      <FolderTile
        class="placeholder"
        key="0"
        name="Create a folder"
        @click="props.activeStore.addAndOpenFolder"
      />
    </template>
  </ul>
</template>

<script setup lang="ts">
import { ref, Ref } from 'vue'

import FolderTile from '@/components/Storage/FolderTile.vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  dirs: Ref<string[]>,
}

if (!props.activeStore?.currDir) throw new Error('No CurrDir')
const data: IDataStore = {
  dirs: ref(props.activeStore.currDir.getChildDirs() || []),
}

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}

function newLoc (name: string) {
  const path = props.activeStore.getFileParent()
  props.activeStore.setCurrentFolder(path, name)
}
</script>

<style scoped lang="scss">
.folders{
  margin-left: 2rem;
  display: flex;
  flex-wrap: wrap;
  // justify-content: space-evenly;
  gap: 40px;
  width: fit-content;
}

.info-text{
  font-size: 1.2rem;
  color: #757B87;
  margin: auto;
}

</style>
