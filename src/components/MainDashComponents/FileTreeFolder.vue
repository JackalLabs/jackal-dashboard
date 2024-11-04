<template>
  <div class="each-row" :class="{ selected: isSelected(props.path) }" @click="clickOnce" @dblclick="openFolder">
    <template v-if="toggleOpen">
      <ArrowOpen/>
      <FolderOpenIcon />
    </template>
    <template v-else>
      <ArrowClosed/>
      <FolderCloseIcon />
    </template>
    {{ props.name }}
  </div>
  <p v-if="loading" class="left-indent">Loading...</p>
  <div class="left-indent">
    <template v-if="Object.keys(childFolders).length > 0">

      <template v-for="folder of Object.values(childFolders).sort((a, b) => a.whoAmI > b.whoAmI ? 1 : -1 )" :key="folder.whoAmI">
        <FileTreeFolder  v-if="folder.whoAmI != undefined" :path="makePath(folder)" :name="folder.whoAmI" :key="folder.whoAmI" :invert="props.invert"/>
      </template>
    </template>
    <template v-else-if="Object.keys(sharerFolders).length > 0">
      <template v-for="folder of Object.values(sharerFolders).sort((a, b) => a.whoAmI > b.whoAmI ? 1 : -1 )" :key="folder.whoAmI">
        <FileTreeFolder  v-if="folder.whoAmI != undefined" :path="makePath(folder)" :name="folder.whoAmI" :key="folder.whoAmI" :invert="props.invert"/>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
  import FolderOpenIcon from '@/assets/svg/vault-icons/FolderOpenIcon.vue'
  import FolderCloseIcon from '@/assets/svg/vault-icons/FolderCloseIcon.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { ref } from 'vue'
  import { toast } from 'vue3-toastify'
  import ArrowClosed from '@/assets/svg/vault-icons/ArrowClosed.vue'
  import ArrowOpen from '@/assets/svg/vault-icons/ArrowOpen.vue'
  import {join} from 'path'
  import { IChildMetaDataMap, IFolderMetaData, TChildFolderMetaDataMap } from '@jackallabs/jackal.js'

  const jackal = useJackalStore()
  const local = useLocalStore()

  let loading = ref<boolean>(false)
  let toggleOpen = ref<boolean>(false)
  let childFolders = ref<TChildFolderMetaDataMap>({})
  let sharerFolders = ref<TChildFolderMetaDataMap>({})
  let timeout = ref(0)

  const props = defineProps<{
    path: string
    name: string
    invert: boolean
  }>()

  function makePath(folder: IFolderMetaData): string {
    if (!folder) {
      toast.error("Cannot make empty folder")
      return ""
    }

    const p = join(props.path, folder.whoAmI)

    return p
  }

  function isSelected(p: string) {
    if (props.invert) {
      return p === local.selectedFolder
    }
    return p === jackal.currDir
  }



  async function expand() {
    setTimeout(() => {
      toggleOpenClose()
    }, 200); // Delay to differentiate between click and double-click
  }

  async function openFolder() {
    if (props.invert) {
      await expand()
      return
    }

    timeout.value += 2

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    jackal.currDir = props.path
    await toast.promise(jackal.buildChildren(), {
      error: `Can't load ${props.path}`,
    })

  }

  async function clickOnce() {
    local.closePopup()// close wallet info all the time

    if (!props.invert) {
      await expand()
      return
    }

    local.selectedFolder = props.path
  }

  async function toggleOpenClose() {
    local.closePopup() // close wallet info all the time

    if (timeout.value > 0) {
      timeout.value --
      return
    }

    toggleOpen.value = !toggleOpen.value
    childFolders.value = {}
    sharerFolders.value = {}

    if (toggleOpen.value) {
      loading.value = true
      try {
        if (props.path.startsWith('Sharing')) {
          if (props.path === 'Sharing') {
            const sharers = await jackal.storage?.readSharing()
            const folders = {}
            for (let i = 0; i < sharers.length; i++) {
              folders[i] = sharers[i]
            }
            sharerFolders.value = folders
          } else {
            // ignore
          }
        } else {
          const contents: IChildMetaDataMap | undefined = await jackal.storage?.readDirectoryContents(props.path)
          if (!contents ) {
            throw new Error(`cannot get contents from ${props.path}`)
          }
          childFolders.value = contents.folders
        }
      } catch (err) {
        console.error(err)
        toast.error(`Can't load ${props.path}`)
      }

      loading.value = false
    }
  }
</script>

<style lang="scss">
  .each-row {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    -webkit-user-select: none; /* Safari */
    -ms-user-select: none; /* IE 10 and IE 11 */
    user-select: none; /* Standard syntax */

    width: min-content;
    min-width: 20rem;

    cursor: pointer;
  }
  .each-row:hover {
    background: var(--clr-yellow);
    cursor: pointer;
  }
  .each-row svg {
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
