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
      <p>{{ gbUsed }} GB of {{ gbAvailable }} GB used</p>
      <p>Storage plan expires in {{ timeLeft }}</p>
      <a href="https://www.jackalprotocol.com/">Refer friends to Jackal!</a>
    </div>
  </div>
</template>

<script setup lang="ts">
  import JackalVaultLogo from '../../assets/svg/JackalVaultLogo.vue'
  import TrashIcon from '@/assets/svg/vault-icons/TrashIcon.vue'
  import SharedWithMeIcon from '@/assets/svg/vault-icons/SharedWithMeIcon.vue'
  import FolderOpenIcon from '@/assets/svg/vault-icons/FolderOpenIcon.vue'
  import FolderCloseIcon from '@/assets/svg/vault-icons/FolderCloseIcon.vue'

  import { useJackalStore } from '@/stores'
  import { ref } from 'vue'

  const jackal = useJackalStore()
  const gbUsed = ref<any>()
  const gbAvailable = ref<any>()
  const timeLeft = ref<string>()

  const { spaceAvailable, spaceUsed, end } = jackal.storagePlanStatus.info
  gbUsed.value = (spaceUsed / Math.pow(10, 9)).toFixed(2)
  gbAvailable.value = spaceAvailable / Math.pow(10, 9)

  const diffTime = Math.abs(end - new Date())
  const timeLeftInDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
  const timeLeftInYears = timeLeftInDays / 365

  if (timeLeftInYears < 1) {
    timeLeft.value = `${timeLeftInDays} Days`
  } else {
    timeLeft.value = `${timeLeftInYears} Years`
  }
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

  .file-tree .top svg {
    max-width: 100%;
  }

  .file-tree .bottom {
    height: 10vh;
    background-color: var(--clr-off-black);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 5px 0;
  }

  .file-tree .bottom > p,
  a {
    color: var(--clr-cream);
    font-size: 15px;
    margin: 4px auto;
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
