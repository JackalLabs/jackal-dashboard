<template>
  <div class="each-row" @click="toggleOpenClose">
    <template v-if="toggleOpen">
      <ArrowOpen />
      <FolderOpenIcon />
    </template>
    <template v-else>
      <ArrowClosed />
      <FolderCloseIcon />
    </template>
    {{ props.path }}
  </div>
  <p v-if="loading" class="left-indent">Loading...</p>
  <div class="left-indent">
    <template v-if="childFolders.length > 0">
      <template v-for="folder of jackal.childFolders">
        <FileTreeFolder :path="folder.whoAmI" />
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
  import FolderOpenIcon from '@/assets/svg/vault-icons/FolderOpenIcon.vue'
  import FolderCloseIcon from '@/assets/svg/vault-icons/FolderCloseIcon.vue'
  import { useJackalStore } from '@/stores'
  import { ref } from 'vue'
  import { toast } from 'vue3-toastify'
  import ArrowClosed from '@/assets/svg/vault-icons/ArrowClosed.vue'
  import ArrowOpen from '@/assets/svg/vault-icons/ArrowOpen.vue'

  const jackal = useJackalStore()

  let loading = ref<boolean>(false)
  let toggleOpen = ref<boolean>(false)
  let childFolders = ref<Array>([])

  const props = defineProps<{
    path: string
  }>()

  async function toggleOpenClose() {
    toggleOpen.value = !toggleOpen.value
    childFolders.value = 0

    if (toggleOpen.value) {
      loading.value = true
      console.log('loadDirectory: ' + props.path)

      if (props.path !== 'Home') {
        // this way it doesn't take forever to reload what has already been loaded for '/Home'
        try {
          await jackal.storage?.loadDirectory(props.path)
        } catch (err) {
          console.error(err)
          toast.error(`Can't load ${props.path}`)
        }
      }

      loading.value = false
      childFolders.value = jackal.storage?.listChildFolders()
      console.log(childFolders.value)
    }
  }
</script>

<style lang="scss">
  .file-tree .each-row {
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

  .left-indent {
    position: relative;
    padding-left: 20px;
  }
</style>
