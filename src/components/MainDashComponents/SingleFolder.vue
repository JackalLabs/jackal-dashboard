<template>
  <div class="single-folder">
    <FolderIcon />
    <p>This is a Folder</p>
    <p>01.01.2025</p>
    <p>10.68GB</p>
  </div>
</template>

<script setup lang="ts">
  import FolderIcon from '@/assets/svg/file-icons/FolderIcon.vue'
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
