<template>
  <div class="each-row" :class="{ selected: isSelected(props.path) }" @click="clickOnce" @dblclick="openFolder">
    <template v-if="toggleOpen">
      <ArrowOpen />
      <FolderOpenIcon />
    </template>
    <template v-else>
      <ArrowClosed />
      <FolderCloseIcon />
    </template>
    {{ props.name }}
  </div>
  <p v-if="loading" class="left-indent">Loading...</p>
  <div class="left-indent">
    <template v-if="Object.keys(childFolders).length > 0">
      <template v-for="folder of childFolders">
        <FileTreeFolder  v-if="folder.whoAmI != undefined" :path="makePath(folder)" :name="folder.whoAmI" />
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
  import {join} from 'path'
  import { IChildMetaDataMap, IFolderMetaData, TChildFolderMetaDataMap } from '@jackallabs/jackal.js'

  const jackal = useJackalStore()

  let loading = ref<boolean>(false)
  let toggleOpen = ref<boolean>(false)
  let childFolders = ref<TChildFolderMetaDataMap>({})
  let timeout = ref(0)

  const props = defineProps<{
    path: string
    name: string
  }>()

  function makePath(folder: IFolderMetaData): string {
    if (!folder) {
      console.log("cannot make empty folder rep")
      return ""
    }

    const p = join(props.path, folder.whoAmI)

    return p
  }

  function isSelected(p: string) {
    console.log(p, jackal.currDir)
    return p === jackal.currDir
  }

  async function openFolder() {
    timeout.value += 2

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    console.log(props.path)

    await toast.promise(jackal.storage.loadDirectory(props.path), {
      error: `Can't load ${props.path}`,
      pending: `Loading ${props.name}`
    })

    jackal.currDir = props.path
    await toast.promise(jackal.buildChildren(), {
      error: `Can't load ${props.path}`,
      pending: `Building ${props.name}`
    })

  }

  async function clickOnce() {
    setTimeout(() => {
      console.log(timeout.value)
      toggleOpenClose()
    }, 200); // Delay to differentiate between click and double-click
  }

  async function toggleOpenClose() {

    if (timeout.value > 0) {
      timeout.value --
      return
    }

    toggleOpen.value = !toggleOpen.value
    childFolders.value = []

    if (toggleOpen.value) {
      loading.value = true
      console.log('loadDirectory: ' + props.path)

      try {
        const contents: IChildMetaDataMap | undefined = await jackal.storage?.readDirectoryContents(props.path)
        if (!contents ) {
          throw new Error(`cannot get contents from ${props.path}`)
        }
        childFolders.value = contents.folders
      } catch (err) {
        console.error(err)
        toast.error(`Can't load ${props.path}`)
      }

      loading.value = false
      console.log(childFolders.value)
    }
  }
</script>

<style lang="scss">
  .file-tree .each-row {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    -webkit-user-select: none; /* Safari */
    -ms-user-select: none; /* IE 10 and IE 11 */
    user-select: none; /* Standard syntax */

    width: min-content;
    min-width: 20rem;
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

  .selected {
    background-color: var(--clr-cream);
  }
</style>
