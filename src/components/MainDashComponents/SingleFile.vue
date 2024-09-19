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
  import { formatBytes, formatBytesUnits } from '../../helpers/util.ts'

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
    cursor: pointer;
  }

  .single-file:hover,
  .single-file-active {
    background: var(--clr-off-cream-dark);
  }

  .single-file-active {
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
