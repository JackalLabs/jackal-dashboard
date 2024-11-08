<template>
  <div class="single-file" :class="{active: isSelected()}" >
    <template v-if="props.info.isFile">
      <component :is="fileSvgList['fallback']" />
    </template>
    <template v-else>
      <FolderIcon />
    </template>
    <p>{{ props.info.name }}</p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
  import { useLocalStore } from '@/stores'
  import { IShareMetaData } from '@jackallabs/jackal.js'
  import { isShareMetaData } from '@/helpers/util.ts'
  import { fileSvgList } from '@/helpers/globals.ts'

  const local = useLocalStore()

  const props = defineProps<{
    info: IShareMetaData
  }>()

  function isSelected(): boolean {
    return local.multiSelected.some((file) => {
        if (isShareMetaData(file)) {
          return file.name === props.info.name
        }
        return false
      })
  }

</script>

<style lang="scss">

</style>
