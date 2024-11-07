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
  import { toast } from 'vue3-toastify'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { IShareMetaData } from '@jackallabs/jackal.js'
  import { isShareMetaData } from '@/helpers/util.ts'
  import { fileSvgList } from '@/helpers/globals.ts'

  const jackal = useJackalStore()
  const local = useLocalStore()

  const props = defineProps<{
    info: IShareMetaData
  }>()

  function isSelected(): boolean {
      const itemExists = local.multiSelected.some((file) => {
        if (isShareMetaData(file)) {
          return file.name === props.info.name
        }
        return false
      })
      return itemExists
  }

</script>

<style lang="scss">
  .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
    cursor: pointer;
  }

  .single-folder:hover {
    background: var(--clr-off-cream-dark);
  }


</style>
