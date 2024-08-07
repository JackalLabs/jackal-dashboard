<template>
  <div class="file-tree">
    <div class="top">
      <JackalVaultLogo />
    </div>
    <div class="mid-section">
      <div class="each-row"><FolderOpenIcon />Opened Folder</div>
      <div class="each-row"><FolderCloseIcon />Closed Folder</div>
      <div class="each-row"><SharedWithMeIcon />Shared with me</div>
      <div class="each-row"><TrashIcon />Trash</div>
    </div>
    <div class="bottom">
      <p>268.52GB of 400GB used</p>
      <p>Storage plan expires in 99.2</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import JackalVaultLogo from '../../assets/svg/JackalVaultLogo.vue'
  import TrashIcon from '@/assets/svg/vault-icons/TrashIcon.vue'
  import SharedWithMeIcon from '@/assets/svg/vault-icons/SharedWithMeIcon.vue'
  import FolderOpenIcon from '@/assets/svg/vault-icons/FolderOpenIcon.vue'
  import FolderCloseIcon from '@/assets/svg/vault-icons/FolderCloseIcon.vue'
</script>

<style lang="scss">
  .file-tree {
    height: 100vh;
    background-color: var(--clr-off-cream-dark);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .file-tree .top {
    height: 10vh;
    max-width: 20vw;
    background-color: var(--clr-off-black);
    padding: 20px;
    display: flex;
    align-items: flex-end;
  }

  .file-tree .bottom {
    height: 10vh;
    background-color: var(--clr-off-black);
    color: var(--clr-cream);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .file-tree .bottom p {
    margin: 10px auto;
  }

  .file-tree .each-row {
    margin: 0.5rem 1rem;
    padding: 5px 10px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
  }
  .file-tree .each-row:hover {
    background: var(--clr-yellow);
    cursor: pointer;
  }
  .file-tree .each-row svg {
    margin-right: 10px;
  }
</style>
