<template>
  <div
    class="main-middle"
    @dragenter.prevent="dragOn"
    @dragover.prevent="dragOn"
    @dragleave.prevent="dragOff"
    @drop.prevent="doDrop"
    @click="clickEmptyArea"
  >
    <div class="top">
      <div class="left">
        <NavigationBar />
        <UploadIcon class="btn" @click="triggerPicker" />
        <input
          id="fileUpload"
          ref="selectedFiles"
          hidden
          multiple
          type="file"
          @change="startUploadingProcess"
        />
        <NewFolderIcon class="btn" @click="createNewFolder" />
      </div>
      <div class="right">
        <KeplrIcon class="clickable" @click="local.toggleWalletInfo" />
        <AppsIcon class="clickable" />
      </div>
    </div>

    <div class="files-n-folders">
      <div class="info-line">
        <p>Name</p>
        <p>Last Modified</p>
        <p>File Size</p>
      </div>
      <hr />

      <!-- <template v-for="(folder, index) of jackal.childFolders" :key="index"> -->
      <template v-for="(folder, index) of mockFolders" :key="index">
        <SingleFolder :info="folder" />
      </template>

      <div class="files-area">
        <!-- <template v-for="(fileMeta, index) of jackal.childFiles" :key="index"> -->
        <template v-for="(fileMeta, index) of mockFiles" :key="index">
          <SingleFile
            :meta="fileMeta"
            @click="userSingleClick(fileMeta, index)"
          />
        </template>
      </div>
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

      <div class="yellow-btn" @click="triggerPicker">
        Browse for files to upload
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useLocalStore, useJackalStore } from '@/stores'

  import NavigationBar from './NavigationBar.vue'
  import SingleFile from './SingleFile.vue'
  import SingleFolder from './SingleFolder.vue'
  import UploadIcon from '../../assets/svg/vault-icons/UploadIcon.vue'
  import NewFolderIcon from '../../assets/svg/vault-icons/NewFolderIcon.vue'
  import AppsIcon from '../../assets/svg/vault-icons/AppsIcon.vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import { IFileMetaData } from '@jackallabs/jackal.js'

  const local = useLocalStore()
  const jackal = useJackalStore()

  const hightlighed = ref<boolean>(false)

  const mockFiles: IFileMetaData[] = [
    {
      fileMeta: {
        lastModified: 0,
        name: 'Frog.png',
        size: 100000,
        type: 'png'
      },
      description: '',
      metaDataType: 'file',
      merkleMem: '',
      merkleRoot: new Uint8Array(),
      thumbnail: '',
      ulid: '',
      location: '',
      merkleHex: ''
    },
    {
      fileMeta: {
        lastModified: 0,
        name: 'Kungfu Panda 3',
        size: 200000000,
        type: 'mp4'
      },
      description: '',
      metaDataType: 'file',
      merkleMem: '',
      merkleRoot: new Uint8Array(),
      thumbnail: '',
      ulid: '',
      location: '',
      merkleHex: ''
    },
    {
      fileMeta: {
        lastModified: 0,
        name: 'Jackal Whitepaper',
        size: 100000,
        type: 'doc'
      },
      description: '',
      metaDataType: 'file',
      merkleMem: '',
      merkleRoot: new Uint8Array(),
      thumbnail: '',
      ulid: '',
      location: '',
      merkleHex: ''
    }
  ]

  const mockFolders = [
    {
      info: {
        name: 'folder 1',
        lastModified: 'xxxx',
        size: '99999'
      }
    },
    {
      info: {
        name: 'folder 2',
        lastModified: 'xxxx',
        size: '99999'
      }
    }
  ]

  const selectedFiles = ref<HTMLElement | null>(null)

  function triggerPicker() {
    selectedFiles.value?.click()
  }

  let uploadTheseFiles: Array<File> = []

  async function startUploadingProcess(e: any) {
    const { files } = e.target

    for (const file of files) {
      uploadTheseFiles.push(file)
    }

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    console.log(uploadTheseFiles)

    await jackal.storage.loadDirectory('Home')
    await jackal.storage.queuePrivate(uploadTheseFiles)
    await jackal.storage.processAllQueues({ monitorTimeout: 90 })
    uploadTheseFiles = []
  }

  // Drag n Drop
  function dragOn() {
    local.dragAndDrop = true
  }

  function dragOff() {
    local.dragAndDrop = false
  }

  async function doDrop(e: DragEvent) {
    local.dragAndDrop = false
    e.preventDefault()

    const files = await processQueuePrep(e.dataTransfer as DataTransfer)
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }
    console.log(files)
    await jackal.storage.queuePrivate(files)
    await jackal.storage.processAllQueues({ monitorTimeout: 90 })
  }

  interface IProcessable {
    items: DataTransferItemList
    files: FileList
  }

  async function processQueuePrep(toQueue: IProcessable): Promise<File[] | []> {
    const preQueue: File[] = []
    if (toQueue.items?.length && toQueue.items[0].kind === 'file') {
      const { items } = toQueue
      preQueue.push(
        ...[...items]
          .filter((file) => file.kind === 'file')
          .map((item) => item.getAsFile() as File)
      )
    } else if (toQueue.files?.length) {
      const { files } = toQueue
      preQueue.push(...[...files])
    } else {
      console.warn('is something wrong in processQueuePrep ???')
      return []
    }
    return preQueue
  }

  async function createNewFolder() {
    console.log('creating new folder...')
    //new folder icon shows up
    // user type in folder name
    // hit enter
    // sign tx
    // jackal.addFolder()
    //refresh page
  }

  // Single Click to select and view info
  // Double Click to open a folder || preview a file
  function userSingleClick(value: any, index: number) {
    local.userSelected = value

    const filesArea = document.querySelector('.files-area')?.children
    const selected = filesArea?.[index]
    selected.className = 'single-file single-file-active'
    for (const each of filesArea) {
      if (each != selected) {
        each.className = 'single-file'
      }
    }
  }

  function clickEmptyArea(e) {
    if (
      document.getElementsByClassName('files-n-folders')[0].contains(e.target)
    ) {
      // click inside
    } else {
      // click outside
      local.userSelected = null
      const filesArea = document.querySelector('.files-area')?.children
      for (const each of filesArea) {
        each.className = 'single-file'
      }
    }
  }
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
    cursor: pointer;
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

  .main-middle .files-n-folders {
    margin: 2rem auto;
    padding: 0 2rem;
    max-width: 1000px;
  }

  .main-middle .files-n-folders .info-line {
    display: grid;
    gap: 10px;
    grid-template-columns: 6fr 2fr 2fr;
    align-items: center;
    font-weight: bold;
  }
  .main-middle .files-n-folders hr {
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
