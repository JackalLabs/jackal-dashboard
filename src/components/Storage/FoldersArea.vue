<template>
  <ul class="tiles folders">
    <template v-if="dirs.length > 0">
      <FolderTile
        v-for="(dirName, index) of dirs"
        :key="index"
        :name="dirName"
        @click="openSubfolder(dirName)"
        @contextmenu.prevent="showDelete(dirName, $event)"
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
      :style="{ top: data.clickY.value + 'px', left: data.clickX.value + 'px' }"
      @focusout="hideDelete"
    >
      <transition name="fade" appear>
        <ul class="dropdown">
          <li>
            <button type="button" @mousedown.prevent.stop="processDelete(data.pendDeleteDirName.value, data.pendDeleteParentPath.value)">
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
  pendDeleteDirName: Ref<string>,
  pendDeleteParentPath: Ref<string>,
  clickX: Ref<number>,
  clickY: Ref<number>
}

const data: IDataStore = {
  showDelete: ref(false),
  pendDeleteDirName: ref(''),
  pendDeleteParentPath: ref(''),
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

  console.log('mantap')
  console.log('Ortu', path)
  console.log('Jeneng', name)
}

function showDelete (dirName: string, event: MouseEvent) {
  data.pendDeleteDirName.value = dirName
  data.pendDeleteParentPath.value = props.activeStore.getFileParent()
  data.clickX.value = event.clientX
  data.clickY.value = event.clientY
  data.showDelete.value = true
}

function hideDelete() {
  data.pendDeleteDirName.value = ""
  data.pendDeleteParentPath.value = ""
  data.showDelete.value = false
}

function processDelete (dirName: string, parentPath: string) {
  // const msgs = await props.activeStore.globalFileIo.rawDeleteTargets()
  // TODO - build out currdir update

  console.log('Wikwik')
  console.log("Path:", parentPath);
  console.log("Name:", dirName);

  props.activeStore.removeFolder(dirName, parentPath)

  hideDelete()
}

function wrappedCreateFolder () {
  props.activeStore.addAndOpenFolder(false)
}

</script>

<style lang="scss">
.folder-delete-container {
  position: absolute;
  background-color: red;
  padding: 10px;
}

</style>
