<template>
  <div class="main-middle">
    <div class="top">
      <div class="left">
        <NavigationBar />
        <UploadIcon class="btn" />
        <NewFolderIcon class="btn" />
      </div>
      <div class="right">
        <KeplrIcon />
        <AppsIcon />
      </div>
    </div>
    <div>
      <p>[Files]</p>
      <p>[Files]</p>
      <p>[Files]</p>
      <p>[Files]</p>
      <p>[Files]</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import NavigationBar from './NavigationBar.vue'
  import UploadIcon from '../../assets/svg/vault-icons/UploadIcon.vue'
  import NewFolderIcon from '../../assets/svg/vault-icons/NewFolderIcon.vue'
  import AppsIcon from '../../assets/svg/vault-icons/AppsIcon.vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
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
</style>
