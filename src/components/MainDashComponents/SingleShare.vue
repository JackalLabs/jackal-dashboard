<template>
  <div class="single-file" :class="{active: isSelected()}" >
    <img
      v-if="thumb !== ''"
      style="max-width: 100%; max-height: 36px"
      :src="thumb"
      alt="Thumbnail"
      class="thumbnail-icon"
    />
    <template v-else-if="props.info.isFile">
      <component :is="fileSvgList['fallback']" />
    </template>
    <template v-else>
      <FolderIcon />
    </template>
    <p>{{ props.info.name }}</p>
    <p>
      {{ lm }}
    </p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { IShareMetaData } from '@jackallabs/jackal.js'
  import { isFileMetaData, isShareMetaData } from '@/helpers/util.ts'
  import { fileSvgList } from '@/helpers/globals.ts'
  import { onMounted, ref } from 'vue'

  const local = useLocalStore()
  const jackal = useJackalStore()
  const thumb = ref('')

  const lm = ref<string>('')

  const props = defineProps<{
    info: IShareMetaData
  }>()

  if (props.info.received !== undefined) {
    const d = new Date(props.info.received)
    lm.value = `${d.getUTCMonth() + 1}/${d.getUTCDate()}/${d.getUTCFullYear()} `
  }

  function isSelected(): boolean {
    return local.multiSelected.some((file) => {
      console.log(file)
        if (isShareMetaData(file)) {
          console.log(file.name, props.info.name)
          return file.name === props.info.name
        }
        return false
      })
  }

  async function getThumbnail() {
    console.log("getting thumbnail!")
    if (isShareMetaData(props.info)) {
      const value = await jackal.storage?.loadThumbnail({ userAddress: props.info.owner, ulid: props.info.pointsTo })
      thumb.value = value || ''
    }
  }


  onMounted(() => {
    getThumbnail()
  })

</script>

<style lang="scss">

</style>
