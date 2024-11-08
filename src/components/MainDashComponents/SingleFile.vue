<template>
  <div class="single-file" :class="{active: isSelected()}">
    <component
      :is="
        fileSvgList[props.meta.fileMeta.type.split('/')[1]] ||
        fileSvgList['fallback']
      "
    />
    <p>{{ props.meta.fileMeta.name }}</p>
    <p>
      {{ lm }}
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
  import { formatBytes, formatBytesUnits, isFileMetaData } from '@/helpers/util.ts'
  import { useLocalStore } from '@/stores/local.ts'

  const local = useLocalStore()
  const lm = ref<string>('')

  const props = defineProps<{
    meta: IFileMetaData
    isLine: boolean
  }>()

  const d = new Date(props.meta.fileMeta.lastModified)
  lm.value = props.meta.fileMeta.lastModified === undefined ? '' : `${d.getUTCMonth()}/${d.getUTCDate()}/${d.getUTCFullYear()} `

  function isSelected(): boolean {
    return local.multiSelected.some((file) => {
      if (isFileMetaData(file)) {
        return file.ulid === props.meta.ulid
      }
      return false
    })
  }



</script>

<style lang="scss">

</style>
