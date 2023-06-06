<template>
  <ul class="tiles folders">
    <template v-if="dirs.length > 0">
      <FolderTile
        v-for="(dirName, index) of dirs"
        :key="index"
        :activeStore="props.activeStore"
        :name="dirName"
        @click="openSubfolder(dirName)"
      />
    </template>
    <template v-else>
      <FolderTile
        key="0"
        :activeStore="props.activeStore"
        class="placeholder"
        name="Create a folder"
        @click="wrappedCreateFolder"
      />
    </template>
  </ul>
</template>

<script lang="ts" setup>
  import { computed } from 'vue'
  import FolderTile from '@/components/Storage/FolderTile.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  const dirs = computed(() => {
    console.log(props.activeStore.currDir)
    if (!props.activeStore.currDir) {
      throw new Error('No CurrDir')
    }
    return props.activeStore.currDir.getChildDirs() || []
  })

  function openSubfolder(name: string) {
    const path = props.activeStore.getFileParent()
    props.activeStore.setCurrentFolder(path, name)
  }

  function wrappedCreateFolder() {
    props.activeStore.addAndOpenFolder(false)
  }
</script>

<style lang="scss">
.tiles.folders > * {flex:0 0 auto;}

</style>
