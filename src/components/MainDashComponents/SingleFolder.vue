<template>
  <div class="single-folder">
    <FolderIcon />
    <p>{{ props.info.info.name }}</p>
    <p>{{ props.info.info.lastModified }}</p>
    <p>{{ props.info.info.size }}</p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'

  const props = defineProps<{
    info: {
      info: {
        name: string
        lastModified: string
        size: 'string'
      }
    }
  }>()

  console.log(props.info)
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
