<template>
  <div class="single-folder" @click="openFolder">
    <FolderIcon />
    <p>{{ props.info.whoAmI }}</p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
  import { toast } from 'vue3-toastify'
  import { useJackalStore } from '@/stores'
  import { IFolderMetaData } from '@jackallabs/jackal.js'

  const jackal = useJackalStore()

  const props = defineProps<{
    info: IFolderMetaData
  }>()

  async function openFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    console.log(props.info)
    const path = `${jackal.currDir}/${props.info.whoAmI}`

    await toast.promise(jackal.storage.loadDirectory(path), {
      error: `Can't load ${path}`,
      pending: `Loading ${props.info}`
    })

    jackal.currDir = path
    await jackal.buildChildren()
  }
</script>

<style lang="scss">
  .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
    cursor: pointer;
  }

  .single-folder:hover {
    background: var(--clr-off-cream-dark);
  }


</style>
