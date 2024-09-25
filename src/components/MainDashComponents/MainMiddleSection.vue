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
        <NewFolderIcon class="btn" @click="addFolder" />
      </div>
      <div class="right">
        <KeplrIcon class="clickable" @click="local.toggleWalletInfo" />
        <!--        <AppsIcon :style="{ backgroundColor: local.appVisibility ? 'var(&#45;&#45;clr-off-cream-dark)' : 'var(&#45;&#45;clr-cream)' }" class="clickable" @click="local.toggleApps"/>-->
        <!--        <div v-if="local.appVisibility" id="app-drawer"></div>-->
      </div>
    </div>

    <div class="files-n-folders">
      <div class="info-line">
        <p>Name</p>
        <p>Last Modified</p>
        <p>File Size</p>
      </div>
      <hr />

      <template v-if="jackal.childFiles.length == 0">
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
      </template>

      <!--      <button @click="testFunction">REFRESH FILE LIST</button>-->
      <!--      <p>Folder Counter: {{ jackal.childFolders.length }}</p>-->
      <!--      <p>File Counter: {{ jackal.childFiles.length }}</p>-->

      <div class="scrollable" v-if="jackal.childFiles.length > 0">
        <template
          v-for="folder of [...jackal.childFolders].sort((a, b) =>
            a.whoAmI > b.whoAmI ? 1 : -1
          )"
          :key="folder.whoAmI"
        >
          <SingleFolder :info="folder" v-if="!jackal.isBuilding()" />
        </template>

        <div class="files-area" v-if="!jackal.isBuilding()">
          <template
            v-for="(fileMeta, index) of [...jackal.childFiles].sort((a, b) =>
              a.fileMeta.name > b.fileMeta.name ? 1 : -1
            )"
            :key="index"
          >
            <SingleFile
              :meta="fileMeta"
              @click="userSingleClick(fileMeta, index)"
              @dblclick="userDoubleClick(fileMeta, index)"
              is-line
            />
          </template>
        </div>

        <div id="pattern"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useLocalStore, useJackalStore } from '@/stores'
  import { toast } from 'vue3-toastify'

  import NavigationBar from './NavigationBar.vue'
  import SingleFile from './SingleFile.vue'
  import SingleFolder from './SingleFolder.vue'
  import UploadIcon from '../../assets/svg/vault-icons/UploadIcon.vue'
  import NewFolderIcon from '../../assets/svg/vault-icons/NewFolderIcon.vue'
  // import AppsIcon from '../../assets/svg/vault-icons/AppsIcon.vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import { IFileMetaData } from '@jackallabs/jackal.js'

  const local = useLocalStore()
  const jackal = useJackalStore()

  const selectedFiles = ref<HTMLElement | null>(null)

  let uploadTheseFiles: Array<File> = []

  function triggerPicker() {
    selectedFiles.value?.click()
  }

  async function letsUpload() {
    const loading = toast.loading(
      `Uploading ${uploadTheseFiles.length} file(s)`
    )

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    await jackal.storage.queuePrivate(uploadTheseFiles)

    try {
      await jackal.storage.processAllQueues({ monitorTimeout: 90 })
      await jackal.buildChildren()
      toast.success('Uploaded!')
      toast.remove(loading)
    } catch (err) {
      console.error(err)
      toast.error('Failed')
      toast.remove(loading)
    }
    uploadTheseFiles = []
  }

  // For the 2 Upload Buttons
  async function startUploadingProcess(e: any) {
    const { files } = e.target

    for (const file of files) {
      uploadTheseFiles.push(file)
    }

    letsUpload()
  }

  // For DragnDrop Upload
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
    for (const file of files) {
      uploadTheseFiles.push(file)
    }

    letsUpload()
  }

  interface IProcessable {
    items: DataTransferItemList
    files: FileList
  }

  // Process files for DragnDrop Upload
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

  async function addFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.modalOpen = 2
  }

  // Single Click to select and view info
  // Double Click to open a folder || preview a file
  function userSingleClick(value: IFileMetaData, index: number) {
    local.userSelected = value

    const filesArea = document.querySelector('.files-area')?.children
    const selected = filesArea?.[index]
    if (!selected) {
      toast('failed to select file')
      return
    }
    selected.className = 'single-file single-file-active'
    for (const each of filesArea) {
      if (each != selected) {
        each.className = 'single-file'
      }
    }
  }

  async function userDoubleClick(value: IFileMetaData, index: number) {
    local.userSelected = value

    const filesArea = document.querySelector('.files-area')?.children
    const selected = filesArea?.[index]

    if (!selected) {
      throw new Error('failed to select file')
    }

    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    selected.className = 'single-file single-file-active'
    for (const each of filesArea) {
      if (each != selected) {
        each.className = 'single-file'
      }
    }

    // Double click to download gets kinda annoying,but what do you think?
    // const ulid = local.userSelected.ulid
    // const file: File = await toast.promise(
    //   jackal.storage.downloadFile(ulid, { progress: 0, chunks: [] }),
    //   {
    //     pending: 'Downloading file...',
    //     error: 'Could not download file',
    //     success: 'Downloaded file!'
    //   }
    // )

    // const aTag: any = document.createElement('a')
    // aTag.href = URL.createObjectURL(file)
    // aTag.download = file.name
    // aTag.target = 'download-shell'
    // aTag.click()
    // URL.revokeObjectURL(aTag.href)
  }

  function clickEmptyArea(e: MouseEvent) {
    const filesArea = document.querySelector('.files-area')

    if (!filesArea?.contains(e.target as HTMLElement)) {
      local.userSelected = undefined
      const children = document.querySelector('.files-area')?.children
      if (children) {
        for (const child of children) {
          child.className = 'single-file'
        }
      }
    }
  }
</script>

<style lang="scss">
  .main-middle {
    display: flex;
    flex-direction: column;
    max-height: 100vh;
    height: 100%;
  }

  .main-middle .top {
    padding: 2rem 2rem 1.75rem 6rem;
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
    flex-grow: 1;
    min-height: 0;

    display: flex;
    flex-direction: column;

    height: 100%;

    padding: 0 0;
  }

  .files-n-folders > .info-line,
  .files-n-folders > .scrollable > .files-area,
  .files-n-folders > .scrollable > .single-folder {
    margin-left: 6rem;
    margin-right: 6rem;
  }

  .files-area {
    margin-bottom: 1rem;
  }

  .main-middle .files-n-folders .info-line {
    display: grid;
    gap: 10px;
    grid-template-columns: 6fr 2fr 2fr;
    align-items: center;
    font-weight: bold;
  }
  .main-middle .files-n-folders hr {
    width: calc(100% - 12rem);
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
    flex-grow: 1;
  }
  .main-middle .empty-folder svg {
    width: 50px;
    height: 50px;
  }

  .scrollable {
    display: flex;
    flex-direction: column;
    overflow-y: scroll;
    height: 100%;
  }

  #app-drawer {
    position: absolute;
    width: 200px;
    height: 200px;
    top: 72px;
    background-color: var(--clr-off-cream-dark);
  }

  #pattern {
    margin-top: auto;
    height: 180px;
    min-height: 180px;
    background: url('@/assets/svg/Tiles/ThinLight.svg');
  }

  .info-line > p {
    margin: 0;
  }

  .files-n-folders > hr {
    margin-block-start: 0.25em;
  }
</style>
