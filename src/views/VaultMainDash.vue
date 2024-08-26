<template>
  <div class="main">
    <div class="left">
      <FileTree />
    </div>

    <template v-if="local.walletInfoVisibility">
      <WalletInfo />
      <div class="right-empty"></div>
    </template>
    <template v-else>
      <div class="mid">
        <MainMiddleSection />
        <ThinLight class="thin-light" />
      </div>
      <div class="right">
        <UtilityColumn />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import MainMiddleSection from '../components/MainDashComponents/MainMiddleSection.vue'
  import FileTree from '../components/MainDashComponents/FileTree.vue'
  import UtilityColumn from '../components/MainDashComponents/UtilityColumn.vue'
  import WalletInfo from '../components/MainDashComponents/WalletInfo.vue'
  import ThinLight from '@/assets/svg/Tiles/ThinLight.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { onMounted } from 'vue'

  const jackal = useJackalStore()
  const local = useLocalStore()

  onMounted(() => {
    console.log('onMounted...')
    runThis()
  })

  async function runThis() {
    await jackal.buildChildren()
    console.log(jackal.childFiles)
    console.log(jackal.childFolders)
  }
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
  .main .right-empty {
    background: var(--clr-off-black);
  }
</style>
