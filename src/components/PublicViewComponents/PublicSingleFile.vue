<template>
  <div class="single-file">
    <component
      :is="
        fileSvgList[props.meta.fileMeta.type.split('/')[1]] ||
        fileSvgList['fallback']
      "
    />
    <p>{{ props.meta.fileMeta.name }}</p>
    <download-icon />
  </div>
</template>

<script setup lang="ts">
  import { fileSvgList } from '@/helpers/globals'
  import type { IFileMetaData } from '@jackallabs/jackal.js'
  import { ref } from 'vue'
  import DownloadIcon from '@/assets/svg/vault-icons/DownloadIcon.vue'

  const lm = ref<string>('')

  const props = defineProps<{
    meta: IFileMetaData
    isLine: boolean
  }>()

  const d = new Date(props.meta.fileMeta.lastModified)
  lm.value = props.meta.fileMeta.lastModified === undefined ? '' : `${d.getUTCMonth()}/${d.getUTCDate()}/${d.getUTCFullYear()} `

</script>

<style lang="scss">

</style>
