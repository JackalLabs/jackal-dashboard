<template>
  <div class="single-file">
    <FolderIcon class="folder-icon" v-if="fileType === 'folder'"/>
    <img
      v-else-if="thumb !== ''"
      style="max-width: 100%; max-height: 40px"
      :src="thumb"
      alt="Thumbnail"
      class="thumbnail-icon"
    />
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
  import { computed, onMounted, ref } from 'vue'
  import DownloadIcon from '@/assets/svg/vault-icons/DownloadIcon.vue'
  import { DownloadFile, getMetaName, isFileMetaData, isFolderMetaData, isShareMetaData } from '@/helpers/util.ts'
  import { useJackalStore } from '@/stores'
  import FolderIcon from '@/assets/svg/vault-icons/FolderIcon.vue'

  const lm = ref<string>('')
  const name = ref('')
  const thumb = ref('')

  const jackal = useJackalStore()

  const props = defineProps<{
    meta: IBaseMetaData
    isLine: boolean
    linkKey: string
    owner: string
  }>()

  async function getThumbnail(): Promise<string> {
      if (isFileMetaData(props.meta)) {
        thumb.value = props.meta.thumbnail
      }
  }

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

  onMounted(() => {
    getThumbnail()
  })

</script>

<style lang="scss">
  .fileName {
    overflow-x: hidden;
    text-overflow: ellipsis;
  }

  .folder-icon {
    height: 36px;
    width: 36px;
  }

  .thumbnail-icon {
    background-color: var(--clr-off-cream-dark);
    padding: 4px;
    min-height: 36px;
    min-width: 36px;
    object-fit: contain;
    box-sizing: border-box;
  }
</style>
