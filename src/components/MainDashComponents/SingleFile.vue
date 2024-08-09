<template>
  <div class="single-file">
    <component
      :is="fileSvgList[data.fileShortType] || fileSvgList['fallback']"
    />
    <p>Filename.jpg</p>
    <p>06.13.2024</p>
    <p>16.68GB</p>
  </div>
</template>

<script setup lang="ts">
  import { fileSvgList } from '@/helpers/globals'

  import ImgIcon from '@/assets/svg/file-icons/ImgIcon.vue'

  const data = {
    fileShortType: ''
  }
  data.fileShortType = 'mp4'
</script>

<style lang="scss">
  .single-file {
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 5fr 2fr 2fr;
    align-items: center;
  }

  .single-file:hover {
    cursor: pointer;
    background: var(--clr-yellow);
  }
</style>
