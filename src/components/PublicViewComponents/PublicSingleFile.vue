<template>
  <div class="single-file">
    <FolderIcon class="folder-icon" v-if="fileType === 'folder'"/>
    <component
      v-else
      :is="
        fileSvgList[fileType.split('/')[1]] ||
        fileSvgList['fallback']
      "
    />
    <p class="fileName">{{ name }}</p>
    <download-icon @click="download"/>
  </div>
</template>

<script setup lang="ts">
  import { fileSvgList } from '@/helpers/globals'
  import type { IBaseMetaData } from '@jackallabs/jackal.js'
  import { computed, ref } from 'vue'
  import DownloadIcon from '@/assets/svg/vault-icons/DownloadIcon.vue'
  import { DownloadFile, getMetaName, isFileMetaData, isFolderMetaData } from '@/helpers/util.ts'
  import { useJackalStore } from '@/stores'
  import FolderIcon from '@/assets/svg/vault-icons/FolderIcon.vue'

  const lm = ref<string>('')
  const name = ref('')

  const jackal = useJackalStore()

  const props = defineProps<{
    meta: IBaseMetaData
    isLine: boolean
    linkKey: string
    owner: string
  }>()

  if (isFileMetaData(props.meta)) {
    const d = new Date(props.meta.fileMeta.lastModified)
    lm.value = props.meta.fileMeta.lastModified === undefined ? '' : `${d.getUTCMonth()}/${d.getUTCDate()}/${d.getUTCFullYear()} `
  }

  name.value = getMetaName(props.meta)

  const fileType = computed(() => {
    if (isFolderMetaData(props.meta)) {
      return 'folder'
    }
    if (isFileMetaData(props.meta)) {
      return props.meta.fileMeta.type
    }
    return ''
  })

  async function download() {
    if (!jackal.storage) {
      throw 'Storage not connected'
    }
    await DownloadFile([props.meta], jackal.storage, props.owner, props.linkKey)
  }

</script>

<style lang="scss">
  .fileName {
    overflow-x: hidden;
    text-overflow: ellipsis;
  }

  .folder-icon {
    height: 30px;
    width: 30px;
  }
</style>
