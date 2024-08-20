<template>
  <div class="main-middle">
    <div class="top">
      <div class="left">
        <NavigationBar />
        <UploadIcon class="btn" />
        <NewFolderIcon class="btn" />
      </div>
      <div class="right">
        <KeplrIcon class="clickable" @click="local.toggleWalletInfo" />
        <AppsIcon class="clickable" />
      </div>
    </div>

    <div class="files-list">
      <div class="info-line">
        <p>Name</p>
        <p>Last Modified</p>
        <p>File Size</p>
      </div>
      <hr />

      <SingleFile />
      <SingleFile />
      <SingleFile />
    </div>

    <!-- Empty Folder -->
    <div class="empty-folder">
      <UploadIcon class="btn" />
      <p>
        Drag & drop files here to upload
        <center>
          <br />
          or
        </center>
      </p>

      <div class="yellow-btn">Browse for files to upload</div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useLocalStore } from '@/stores'

  import NavigationBar from './NavigationBar.vue'
  import SingleFile from './SingleFile.vue'
  import UploadIcon from '../../assets/svg/vault-icons/UploadIcon.vue'
  import NewFolderIcon from '../../assets/svg/vault-icons/NewFolderIcon.vue'
  import AppsIcon from '../../assets/svg/vault-icons/AppsIcon.vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'

  const local = useLocalStore()
</script>

<style lang="scss">
  .main-middle .top {
    padding: 2rem;
    display: grid;
    grid-template-columns: 3fr 1fr;
  }

  .main-middle .top .left {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .main-middle .top .left .btn {
    background: var(--clr-off-cream-dark);
    height: 1.5rem;
    width: 1.5rem;
    padding: 10px;
  }

  .main-middle .top .right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .main-middle .top .right svg:first-child {
    height: 30px;
  }
  .main-middle .top .right .clickable:hover {
    cursor: pointer;
  }

  .main-middle .files-list {
    margin: 2rem auto;
    padding: 0 2rem;
    max-width: 1000px;
  }

  .main-middle .files-list .info-line {
    display: grid;
    gap: 10px;
    grid-template-columns: 6fr 2fr 2fr;
    align-items: center;
    font-weight: bold;
  }
  .main-middle .files-list hr {
    width: 100%;
    height: 2px;
    background: var(--clr-off-black);
    border: none;
  }

  .main-middle .empty-folder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
  .main-middle .empty-folder svg {
    width: 50px;
    height: 50px;
  }
</style>
