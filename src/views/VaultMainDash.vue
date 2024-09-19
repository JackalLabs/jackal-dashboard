<template>
  <Popup></Popup>
  <div class="main">

    <div class="left">
      <FileTree />
    </div>

    <template v-if="local.walletInfoVisibility">
      <WalletInfo />
      <div class="right-empty"></div>
    </template>
    <template v-else>
      <div class="mid" :class="{ dropzone: local.dragAndDrop }">
        <MainMiddleSection />
        <ThinLight class="thin-light" />
      </div>
      <div class="right">
        <UtilityColumn />
      </div>
      <template v-if="local.dragAndDrop">
        <div class="float-bottom">
          <UploadIcon class="btn" />
          <p>Drag & drop files here to upload</p>
        </div>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
  import MainMiddleSection from '../components/MainDashComponents/MainMiddleSection.vue'
  import FileTree from '../components/MainDashComponents/FileTree.vue'
  import UtilityColumn from '../components/MainDashComponents/UtilityColumn.vue'
  import WalletInfo from '../components/MainDashComponents/WalletInfo.vue'
  import ThinLight from '@/assets/svg/Tiles/ThinLight.vue'
  import UploadIcon from '@/assets/svg/vault-icons/UploadIcon.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { onMounted } from 'vue'
  import { toast } from 'vue3-toastify'
  import router from '@/router'
  import Popup from '@/components/MainDashComponents/Popup.vue'

  const jackal = useJackalStore()
  const local = useLocalStore()

  onMounted(() => {
    console.log('onMounted...')
    console.log(jackal.ready.signer)
    if (!jackal.ready.signer) {
      router.push({path : "/"})
      return
    }

    getFilesFolders()

    loadProviderPool()
  })

  async function getFilesFolders() {
      await toast.promise(jackal.buildChildren(), {
        pending: 'Entering the Vault, please hold...',
        error: 'Failed to load Files and Folders'
      })
  }

  async function loadProviderPool() {
    if (!jackal.storage){
      return
    }
    await toast.promise(jackal.storage.loadProviderPool(), {
      pending: 'Loading Provider Pool...',
      error: 'Failed to load provider pool'
    })
  }
</script>

<style lang="scss">
  html {
    max-height: 100vh;
    overflow: hidden;
  }

  .main {
    margin: 0 auto;
    // width: 100vw;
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
  .dropzone {
    outline: 5px solid var(--clr-highlight-active);
    opacity: 40%;
  }
  .float-bottom {
    position: absolute;
    bottom: 50px;
    left: 43%;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    background-color: var(--clr-highlight-active);
    border-radius: 20px;
    padding: 10px 15px;
  }
</style>
