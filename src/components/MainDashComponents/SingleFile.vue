<template>
  <div class="single-file">
    <component
      :is="fileSvgList[meta.fileMeta.type] || fileSvgList['fallback']"
    />
    <p>{{ props.meta.fileMeta.name }}</p>
    <p>
      {{ `${lm.getUTCMonth()}/${lm.getUTCDate()}/${lm.getUTCFullYear()} ` }}
    </p>
    <p class="units">
      <span>{{ formatBytes(props.meta.fileMeta.size) }}</span>
      <span>{{ formatBytesUnits(props.meta.fileMeta.size) }}</span>
    </p>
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

  function formatBytes(bytes: number): string {
    const units = ['bytes', 'KB', 'MB', 'GB', 'TB'];
    let unitIndex = 0;

    while (bytes >= 1024 && unitIndex < units.length - 1) {
      bytes /= 1024;
      unitIndex++;
    }

    return `${bytes.toFixed(1)}`;
  }

  function formatBytesUnits(bytes: number): string {
    const units = ['bytes', 'KB', 'MB', 'GB', 'TB'];
    let unitIndex = 0;

    while (bytes >= 1024 && unitIndex < units.length - 1) {
      bytes /= 1024;
      unitIndex++;
    }

    return `${units[unitIndex]}`;
  }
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

  .units {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    max-width: 4rem;
  }

  .units > *:last-child {
    margin-left: 6px;
  }

</style>
