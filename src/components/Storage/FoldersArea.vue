<template>
  <ul class="tiles folders">
    <template v-if="dirs.length > 0">
      <FolderTile
        v-for="(dirName, index) of dirs"
        :key="index"
        :name="dirName"
        :activeStore="props.activeStore"
        @click="openSubfolder(dirName)"
      />
    </template>
    <template v-else>
      <FolderTile
        class="placeholder"
        key="0"
        name="Create a folder"
        :activeStore="props.activeStore"
        @click="wrappedCreateFolder"
      />
    </template>
  </ul>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import FolderTile from '@/components/Storage/FolderTile.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

const dirs = computed(() => {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  return props.activeStore.currDir.getChildDirs() || []
})

function openSubfolder (name: string) {
  const path = props.activeStore.getFileParent()
  props.activeStore.setCurrentFolder(path, name)
}
function wrappedCreateFolder () {
  props.activeStore.addAndOpenFolder(false)
}
</script>

<style lang="scss"></style>
