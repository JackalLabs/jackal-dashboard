<template>
  <div class="single-file">
    <component
      :is="fileSvgList[meta.fileMeta.type] || fileSvgList['fallback']"
    />
    <p>{{ props.meta.fileMeta.name }}</p>
    <p>{{ props.meta.fileMeta.lastModified }}</p>
    <p>{{ props.meta.fileMeta.size }}</p>
  </div>
</template>

<script setup lang="ts">
  import { fileSvgList } from '@/helpers/globals'
  import type { IFileMetaData } from '@jackallabs/jackal.js'

  const props = defineProps<{
    meta: IFileMetaData
    isLine: boolean
  }>()
</script>

<style lang="scss">
  .single-file {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
  }

  .single-file:hover,
  .single-file-active {
    cursor: pointer;
    background: var(--clr-yellow);
  }
</style>
