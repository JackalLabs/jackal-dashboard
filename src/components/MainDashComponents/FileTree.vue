<template>
  <div class="file-tree">
    <div class="top">
      <span id="version-tag">Beta - v1.1.0</span>
      <JackalVaultLogo />
    </div>
    <div class="mid-section">
      <FileTreeFolder :path="`Home`" :name="`Home`" :invert="false"/>
      <div class="each-row" @click="openShared">
        <ArrowClosed style="opacity: 0%;"/>
        <SharedWithMeIcon />
        Shared with me
      </div>
<!--      <div class="each-row"><SharedWithMeIcon />Shared with me</div>-->
<!--      <div class="each-row"><TrashIcon />Trash</div>-->
    </div>
    <div class="bottom">
      <RouterLink to="/plans">{{ gbUsed }} GB of {{ gbAvailable }} GB used</RouterLink>
      <p>Storage plan expires in {{ timeLeft }}</p>
      <a href="#" @click="local.bigPopup = 2">Refer friends to Jackal!</a>
    </div>
  </div>
</template>

<script setup lang="ts">
  import FileTreeFolder from '@/components/MainDashComponents/FileTreeFolder.vue'
  import JackalVaultLogo from '../../assets/svg/JackalVaultLogo.vue'
  // import TrashIcon from '@/assets/svg/vault-icons/TrashIcon.vue'
  // import SharedWithMeIcon from '@/assets/svg/vault-icons/SharedWithMeIcon.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { ref } from 'vue'
  import ArrowClosed from '@/assets/svg/vault-icons/ArrowClosed.vue'
  import ArrowOpen from '@/assets/svg/vault-icons/ArrowOpen.vue'
  import FolderOpenIcon from '@/assets/svg/vault-icons/FolderOpenIcon.vue'
  import FolderCloseIcon from '@/assets/svg/vault-icons/FolderCloseIcon.vue'
  import SharedWithMeIcon from '@/assets/svg/vault-icons/SharedWithMeIcon.vue'
  import { toast } from 'vue3-toastify'

  const jackal = useJackalStore()
  const local = useLocalStore()
  const gbUsed = ref("0")
  const gbAvailable = ref(0)
  const timeLeft = ref('N/A')

    const plan = await jackal.getStoragePlanInfo()
    if (plan) {
      gbUsed.value = plan.gbUsed
      gbAvailable.value = plan.gbAvailable
      timeLeft.value = plan.timeLeft
    } else {
      console.warn("Failed to update storage plan")
    }


    async function openShared() {
      if (!jackal.storage) {
        throw new Error('Storage must be connected first')
      }

      jackal.currDir = "Shared"
      await toast.promise(jackal.buildChildren(), {
        error: `Can't load Shared files`,
      })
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
    background-color: var(--clr-off-black);
    //padding: 20px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .file-tree .top svg {
    width: 90%;
    height: auto;
    padding-bottom: 1vh;
  }

  .file-tree .mid-section {
    display: flex;
    height: 70vh;
    flex-direction: column;
    justify-content: flex-start;
    overflow-y: scroll;
    padding-top: 1rem;
    padding-left: 1rem;
  }
  .file-tree .mid-section::-webkit-scrollbar {
    width: 0px;
  }

  .file-tree .bottom {
    height: 10vh;
    background-color: var(--clr-off-black);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 5px 0;
    z-index: 1;
  }

  .file-tree .bottom > p,
  a {
    color: var(--clr-cream);
    font-size: 15px;
    margin: 4px auto;
  }

  .mid-section > div:last-child {
    margin-bottom: 24px;
  }

  #version-tag {
    position: absolute;
    left: 1rem;
    top: 1rem;
    color: var(--clr-cream);
  }
</style>
