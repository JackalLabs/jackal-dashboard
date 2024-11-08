<template>
  <div class="single-file" :class="{active: isSelected()}" >
    <template v-if="props.info.isFile">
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
  import { useLocalStore } from '@/stores'
  import { IShareMetaData } from '@jackallabs/jackal.js'
  import { isShareMetaData } from '@/helpers/util.ts'
  import { fileSvgList } from '@/helpers/globals.ts'
  import { ref } from 'vue'

  const local = useLocalStore()

  const lm = ref<string>('')

  const props = defineProps<{
    info: IShareMetaData
  }>()

  const d = new Date(props.info.received)
  lm.value = props.info.received === undefined ? '' : `${d.getUTCMonth()}/${d.getUTCDate()}/${d.getUTCFullYear()} `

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

</script>

<style lang="scss">

</style>
