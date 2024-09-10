<template>
  <div class="single-file">
    <component
      :is="fileSvgList[meta.fileMeta.type] || fileSvgList['fallback']"
    />
    <p>{{ props.meta.fileMeta.name }}</p>
    <p>
      {{ `${lm.getUTCMonth()}/${lm.getUTCDate()}/${lm.getUTCFullYear()} ` }}
    </p>
    <p>{{ props.meta.fileMeta.size }}</p>
  </div>
</template>

<script setup lang="ts">
  import { fileSvgList } from '@/helpers/globals'
  import type { IFileMetaData } from '@jackallabs/jackal.js'
  import { ref } from 'vue'

  const lm = ref<any>('')

  const props = defineProps<{
    meta: IFileMetaData
    isLine: boolean
  }>()

  lm.value = new Date(props.meta.fileMeta.lastModified)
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
