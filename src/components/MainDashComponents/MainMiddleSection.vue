<template>
  <div id="loadingBar" :style=loadingWidth></div>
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
        <HomeIcon class="btn" @click="goHome" />
        <NavigationBar />
        <UploadIcon class="btn" @click="triggerPicker" :class="{ disabled: local.isUploading }"/>
        <input
          id="fileUpload"
          ref="selectedFiles"
          hidden
          multiple
          type="file"

          :disabled="local.isUploading"
          @change="startUploadingProcess"
        />
        <NewFolderIcon class="btn" @click="addFolder" />
      </div>
      <div class="right">
        <BellActiveIcon class="btn cream bell" @click="processNotifications" v-if="jackal.notificationCount > 0" />
        <BellIcon class="btn cream bell" @click="processNotifications" v-else />
        <KeplrIcon v-if="local.selectedWallet==='keplr'" class="clickable" @click="local.bigPopup = 1" />
        <LeapIcon v-if="local.selectedWallet==='leap'" class="clickable" @click="local.bigPopup = 1" />

        <!--        <AppsIcon :style="{ backgroundColor: local.appVisibility ? 'var(&#45;&#45;clr-off-cream-dark)' : 'var(&#45;&#45;clr-cream)' }" class="clickable" @click="local.bigPopup = 3"/>-->
        <!--        <div v-if="local.appVisibility" id="app-drawer"></div>-->
      </div>
    </div>

    <div class="files-n-folders">
      <div class="info-line">
        <p>Name</p>
        <div></div>
        <p>{{ jackal.currDir.startsWith('Shared') ? 'Received On' : 'Last Modified' }}</p>
        <p>File Size</p>
      </div>
      <hr />

      <template
        v-if="(jackal.childFiles.length == 0 && jackal.childFolders.length == 0) && !jackal.currDir.startsWith('Shared')"
      >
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

      <div
        class="scrollable"
        v-if="jackal.childFiles.length > 0 || jackal.childFolders.length > 0"
      >
        <template
          v-for="folder of [...jackal.childFolders].sort((a, b) =>
            a.whoAmI > b.whoAmI ? 1 : -1
          )"
          :key="folder.whoAmI"
        >
          <SingleFolder
            :info="folder"
            :key="folder.whoAmI"
            v-if="!jackal.isBuilding()"
          />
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

      <div
        class="scrollable"
        v-if="jackal.childSharing.length > 0"
      >
        <div class="files-area" v-if="!jackal.isBuilding()">
          <template
            v-for="(share, index) of [...jackal.childSharing].sort((a, b) =>
              a.name > b.name ? 1 : -1
            )"
            :key="share.ulid"
          >
            <SingleShare
              :info="share"
              @click="userSingleClick(share, index)"
              @dblclick="userDoubleClick(share, index)"
            />
          </template>

        </div>
        <div id="pattern"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { toast } from 'vue3-toastify'

  import NavigationBar from './NavigationBar.vue'
  import SingleFile from './SingleFile.vue'
  import SingleFolder from './SingleFolder.vue'
  import UploadIcon from '../../assets/svg/vault-icons/UploadIcon.vue'
  import NewFolderIcon from '../../assets/svg/vault-icons/NewFolderIcon.vue'
  // import AppsIcon from '../../assets/svg/vault-icons/AppsIcon.vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import { IFileMetaData, IShareMetaData } from '@jackallabs/jackal.js'
  import { compareFileMetaData, compareShareMetaData, DownloadFile } from '@/helpers/util.ts'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'
  import HomeIcon from '@/assets/svg/vault-icons/HomeIcon.vue'
  import SingleShare from '@/components/MainDashComponents/SingleShare.vue'
  import BellIcon from '@/assets/svg/vault-icons/BellIcon.vue'
  import BellActiveIcon from '@/assets/svg/vault-icons/BellActiveIcon.vue'

  const local = useLocalStore()
  const jackal = useJackalStore()

  const uploadProgress = ref(0.0)
  const loadingWidth = computed(() => {
    const prog = Math.trunc(uploadProgress.value)

    return `width: ${prog}%`
  })

  const selectedFiles = ref<HTMLElement | null>(null)

  let uploadTheseFiles: Array<File> = []

  function triggerPicker() {
    selectedFiles.value?.click()
  }

  async function letsUpload() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    if (local.isUploading) {
      toast.warn("Please wait for the current file to finish uploading!")
      return
    }

    let size = 0
    for (const uploadThisFile of uploadTheseFiles) {
      size += uploadThisFile.size // TODO: uncap uploads for testing
      if (size > 1350000000) {
        uploadTheseFiles = []
        toast.error("Can't upload files totalling more than 1.3gb in one tx.")
        return
      }
    }
    console.log("SIZE", size)

    let expectedTime = (size / 1000000) / 2.5
    if (expectedTime < 6) {
      expectedTime = 6
    }
    expectedTime = expectedTime * 1000 * 3

    local.isUploading = true

    try {


      await toast.promise(jackal.storage.queuePrivate(uploadTheseFiles), {
        pending: `Building upload queue...`,
        error: 'Failed to build upload queue'
      })

      let done = false
      let progress = 0



      const chunk = expectedTime / 5000

      try {

        const f = function () {
          if (done) {
            return
          }

          if (progress < expectedTime) {
            progress += chunk
          } else {
            return
          }

          uploadProgress.value = Math.min((progress / expectedTime) * 100, 85)

          setTimeout(f, chunk)
        }
        f()

        await toast.promise(jackal.storage.processAllQueues({ monitorTimeout: 90 }), {
          pending: `Uploading ${uploadTheseFiles.length} file${uploadTheseFiles.length > 1 ? 's' : ''}, do not close page!`
        })
        done = true

        await jackal.buildChildren()

      } catch (err) {
        toast.error(err)
      }


    } finally {
      uploadTheseFiles = []
      local.isUploading = false
      uploadProgress.value = 0
    }
  }

  // For the 2 Upload Buttons
  async function startUploadingProcess(e: any) {
    const { files } = e.target

    for (const file of files) {
      uploadTheseFiles.push(file)
    }

    await letsUpload()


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

    await letsUpload()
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

  async function processNotifications() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    await toast.promise(jackal.processSharing(),
      {
        pending: "Importing new shared files...",
        success: "Imported new shared files",
        error: "Failed to import new shared files."
      })

    await jackal.buildChildren()
  }

  async function addFolder() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    local.modalOpen = 2
  }

  async function goHome() {
    if (!jackal.storage) {
      throw new Error('Storage must be connected first')
    }

    jackal.currDir = "Home"
    await jackal.buildChildren()
  }

  // Single Click to select and view info
  // Double Click to open a folder || preview a file
  function userSingleClick(value: IFileMetaData | IShareMetaData, index: number) {
    ('isFile' in value) ? local.saveSomethingSelected('share') : local.saveSomethingSelected('file')
    if (!local.isShiftPressed) {
      local.multiSelected.length = 0
    } else {
      if ('isFile' in value) {
        const known = value as IShareMetaData
        const itemExists = local.multiSelected.some((file) => compareShareMetaData(file, known))
        if (itemExists) {
          local.multiSelected = local.multiSelected.filter((file) => !compareShareMetaData(file, known))
          return
        }
      } else {
        const known = value as IFileMetaData
        const itemExists = local.multiSelected.some((file) => compareFileMetaData(file, known))
        if (itemExists) {
          local.multiSelected = local.multiSelected.filter((file) => !compareFileMetaData(file, known))
          return
        }
      }
    }

    local.multiSelected.push(value)

    const filesArea = document.querySelector('.files-area')?.children
    const selected = filesArea?.[index]
    if (!selected) {
      toast('failed to select file')
      return
    }
  }

  async function userDoubleClick(value: IFileMetaData | IShareMetaData, index: number) {
    if (!jackal.storage) {
      throw 'Storage not connected'
    }
    userSingleClick(value, index)
    await DownloadFile(local.multiSelected, jackal.storage, jackal.address)
  }

  function clickEmptyArea(e: MouseEvent) {
    const filesArea = document.querySelector('.files-area')
    const scrollable = document.querySelector('.scrollable')

    if (
      !filesArea?.contains(e.target as HTMLElement) &&
      !scrollable?.contains(e.target as HTMLElement)
    ) {
      local.multiSelected.length = 0
    }
  }
</script>

<style lang="scss">
  .main-middle {
    display: flex;
    flex-direction: column;
    max-height: 100dvh;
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

  .main-middle .top .right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 1rem;
  }

  .main-middle .top * .btn {
    background: var(--clr-off-cream-dark);
    height: 1.5rem;
    width: 1.5rem;
    padding: 10px;
    cursor: pointer;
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
    grid-template-columns: 30px 5fr 2fr 2fr;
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
    margin-block-start: 0.4em;
  }

  .single-file input {
    opacity: 0;
    margin-left: 10px;
    cursor: pointer;
    width: 20px;
    height: 20px;
  }
  .single-file input:checked {
    opacity: 100;
  }
  .single-file:hover input {
    opacity: 100;
  }

  .single-file, .single-folder {
    display: grid;
    gap: 10px;
    grid-template-columns: 36px 5fr 2fr 2fr;
    align-items: center;
    cursor: pointer;
  }



  .single-file:hover,
  .single-file-active {
    background: var(--clr-off-cream-dark);
  }

  .active {
    background: var(--clr-yellow) !important;
  }

  .single-file > p {
    text-overflow: ellipsis;
    overflow-x: hidden;
  }

  .units {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    max-width: 4rem;
    min-width: fit-content;
  }

  .units > *:last-child {
    margin-left: 6px;
  }

  .cream {
    background-color: var(--clr-cream) !important;
  }

  .bell {
    padding: 4px !important;
    width: 36px !important;
    height: 36px !important;
  }

  #loadingBar {
    position: absolute;
    height: 0.25rem;
    width: 100%;
    background-color: var(--clr-yellow);
    z-index: 1000;
    top: 0;
    left: 0;
  }
</style>
