<template>
  <div class="single-file" :class="{ active: isSelected() }">
    <img
      v-if="thumb !== ''"
      style="max-width: 100%; max-height: 36px"
      :src="thumb"
      alt="Thumbnail"
      class="thumbnail-icon"
    />
    <component
      v-else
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
  import { onMounted, ref } from 'vue'
  import {
    formatBytes,
    formatBytesUnits,
    isFileMetaData
  } from '@/helpers/util.ts'
  import { useLocalStore } from '@/stores/local.ts'

  const local = useLocalStore()
  const lm = ref<string>('')
  const thumb = ref('')

  const props = defineProps<{
    meta: IFileMetaData
    isLine: boolean
  }>()

  const d = new Date(props.meta.fileMeta.lastModified)
  lm.value =
    props.meta.fileMeta.lastModified === undefined ? '' : d.toLocaleDateString()
  // : `${d.getUTCMonth()}/${d.getUTCDate()}/${d.getUTCFullYear()} `

  async function getThumbnail() {
    if (isFileMetaData(props.meta)) {
      thumb.value = props.meta.thumbnail
    }
  }

  function isSelected(): boolean {
    return local.multiSelected.some((file) => {
      if (isFileMetaData(file)) {
        return file.ulid === props.meta.ulid
      }
      return false
    })
  }

  onMounted(() => {
    getThumbnail()
  })
</script>

<style lang="scss">
  .thumbnail-icon {
    background-color: var(--clr-off-cream-dark);
    padding: 4px;
    min-height: 36px;
    min-width: 36px;
    object-fit: contain;
    box-sizing: border-box;
  }
</style>
