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

  .single-file input {
    opacity: 0;
    margin-left: 10px;
    cursor: pointer;
    width: 20px;
    height: 20px;
  }
  .single-file input:checked {
    opacity: 100;
  }
  .single-file:hover input {
    opacity: 100;
  }

  .single-file {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
    cursor: pointer;
  }

  .single-file:hover,
  .single-file-active {
    background: var(--clr-off-cream-dark);
  }

  .active {
    background: var(--clr-yellow) !important;
  }

  .single-file > p {
    text-overflow: ellipsis;
    overflow-x: hidden;
  }

  .units {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    max-width: 4rem;
    min-width: fit-content;
  }

  .units > *:last-child {
    margin-left: 6px;
  }


</style>
