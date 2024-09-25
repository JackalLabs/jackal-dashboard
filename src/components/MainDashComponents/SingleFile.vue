<template>
  <div class="single-file">
    <input type="checkbox" @change="addToMultiSelect" />
    <component
      :is="
        fileSvgList[props.meta.fileMeta.type.split('/')[1]] ||
        fileSvgList['fallback']
      "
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
  import { useLocalStore } from '@/stores/local.ts'

  const local = useLocalStore()
  const lm = ref<any>('')

  const props = defineProps<{
    meta: IFileMetaData
    isLine: boolean
  }>()

  lm.value = new Date(props.meta.fileMeta.lastModified)

  function addToMultiSelect(e) {
    let checked = e.target.checked
    if (checked) {
      local.multiSelected.push(props.meta)
    } else {
      local.multiSelected.forEach((e, i) => {
        if (props.meta.fileMeta == e.fileMeta) local.multiSelected.splice(i, 1)
      })
      // local.multiSelected = []
    }
  }
</script>

<style lang="scss">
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
    grid-template-columns: 0fr 1fr 5fr 2fr 2fr;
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
