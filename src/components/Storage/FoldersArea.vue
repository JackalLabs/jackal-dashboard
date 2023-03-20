<template>
  <ul class="tiles folders">
    <template v-if="dirs.length > 0">
      <FolderTile
        v-for="(dirName, index) of dirs"
        :key="index"
        :name="dirName"
        @click="openSubfolder(dirName)"
        @contextmenu="showDelete($event, dirName)"
        @focusout="hideDelete"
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
  <template v-if="data.showDelete.value">
    <div
      class="folder-delete-container"
      tabindex="-1"
      :style="{ top: data.clickX.value + 'px', left: data.clickX.value + 'px' }"
    >
      <transition name="fade" appear>
        <ul class="dropdown">
          <li
            @click="processDelete"
          >
            <button type="button">
              <span>Delete Folder</span>
            </button>
          </li>
        </ul>
      </transition>
    </div>
  </template>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Ref } from 'vue'

import FolderTile from '@/components/Storage/FolderTile.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  showDelete: Ref<boolean>,
  pendDelete: Ref<string>,
  clickX: Ref<number>,
  clickY: Ref<number>
}

const data: IDataStore = {
  showDelete: ref(false),
  pendDelete: ref(''),
  clickX: ref(0),
  clickY: ref(0)
}

const dirs = computed(() => {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  return props.activeStore.currDir.getChildDirs() || []
})

function openSubfolder (name: string) {
  const path = props.activeStore.getFileParent()
  props.activeStore.setCurrentFolder(path, name)
}
function showDelete (e: PointerEvent, name: string) {
  // console.log(e)
  e.preventDefault()
  data.pendDelete.value = name
  data.clickX.value = e.x
  data.clickY.value = e.y
  data.showDelete.value = true
}
function hideDelete () {
  data.pendDelete.value = ''
  data.showDelete.value = !data.showDelete.value
}
async function processDelete () {
  // const msgs = await props.activeStore.globalFileIo.rawDeleteTargets()
  // TODO - build out currdir update
}
function wrappedCreateFolder () {
  props.activeStore.addAndOpenFolder(false)
}

</script>

<style lang="scss">
.folder-delete-container {
  position: absolute;
}

</style>
