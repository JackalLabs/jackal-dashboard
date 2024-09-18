<template>
  <div class="single-folder" @click="openFolder">
    <FolderIcon />
    <p>{{ props.info }}</p>
    <!-- <p>{{ props.info.info.lastModified }}</p>
    <p>{{ props.info.info.size }}</p> -->
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
  import { toast } from 'vue3-toastify'
  import { useJackalStore } from '@/stores'

  const jackal = useJackalStore()

  const props = defineProps<{
    info: String
  }>()

  async function openFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    const path = `${jackal.currDir}/${props.info}`

    await toast.promise(jackal.storage.loadDirectory(path), {
      error: `Can't load ${path}`,
      pending: `Loading ${props.info}`
    })
    await jackal.buildChildren()
  }
</script>

<style lang="scss">
  .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
  }

  .single-folder:hover {
    cursor: pointer;
    background: var(--clr-yellow);
  }
</style>
