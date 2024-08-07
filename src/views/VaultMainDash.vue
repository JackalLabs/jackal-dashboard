<template>
  <div class="main">
    <div class="left">
      <FileTree />
    </div>
    <div class="mid">
      <MainMiddleSection />
      <ThinLight class="thin-light" />
    </div>
    <div class="right">
      <UtilityColumn />
    </div>
  </div>
</template>

<script setup lang="ts">
  import MainMiddleSection from '../components/MainDashComponents/MainMiddleSection.vue'
  import FileTree from '../components/MainDashComponents/FileTree.vue'
  import UtilityColumn from '../components/MainDashComponents/UtilityColumn.vue'
  import ThinLight from '@/assets/svg/Tiles/ThinLight.vue'
  import { useJackalStore } from '@/stores'

  console.log('welcome to vault')

  const jackal = useJackalStore()
</script>

<style lang="scss">
  .main {
    margin: 0 auto;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    // max-width: 1400px;
    display: grid;
    grid-template-columns: 2fr 6fr 2fr;
  }
  .main .mid {
    position: relative;
  }
  .thin-light {
    position: absolute;
    left: 0;
    bottom: -5px;
    z-index: -1;
    width: 60vw;
  }
</style>
