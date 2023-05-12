<template>
  <div v-if="data.hasActiveStorage.value" class="storage-dashboard">
    <TopInfoBar
      :activeStore="props.activeStore"
      :components="data.topBarElements"
    />

    <template v-if="data.isLedger.value">
      We apologize, Ledger is not supported for storage at this time.
    </template>

    <template v-else>
      <template v-if="!props.activeStore.globalWallet.getStorageInitStatus()">
        <div class="main-container">
          <main>
            <h1>Storage</h1>
            <p>Initialize Service?</p>
            <button class="primary-btn" @click="initStorage">Run</button>
          </main>
        </div>
      </template>

      <template
        v-if="
          props.activeStore.globalWallet.getStorageInitStatus() &&
          data.bootDone.value
        "
      >
        <div
          :class="{ dropzone: data.dragging.value }"
          class="main-container"
          @dragenter.prevent="dragOn"
          @dragover.prevent="dragOn"
          @drop.prevent="doDrop"
        >
          <main>
            <h1>Storage</h1>
            <div v-if="data.initComplete.value" class="popup-content">
              <div class="inline-content">
                <h2>Available Folders</h2>
                <button
                  class="new-folder-btn"
                  @click="props.activeStore.addAndOpenFolder(false)"
                >
                  + New Folder
                </button>
              </div>
              <FoldersArea :activeStore="props.activeStore" />
              <h2>Files</h2>
              <FilesArea :activeStore="props.activeStore" />
            </div>
            <!-- /.content -->
          </main>
          <aside>
            <StorageMenu
              :activeStore="props.activeStore"
              :processQueuePrep="processQueuePrep"
              :queueList="queueList"
            />
            <DownloadMenu
              v-if="downloadCount > 0"
              :activeStore="props.activeStore"
            />

            <StorageUsedBar :activeStore="props.activeStore" />
          </aside>
          <div class="dropzonemask" @dragleave.prevent="dragOff"></div>
        </div>
        <!-- main-container -->
      </template>
    </template>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { computed, onMounted, onUnmounted, ref } from 'vue'
  import FoldersArea from '@/components/Storage/FoldersArea.vue'
  import FilesArea from '@/components/Storage/FilesArea.vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import StorageUsedBar from '@/components/Storage/StorageUsedBar.vue'

  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import StorageMenu from '@/components/Storage/StorageMenu.vue'
  import router from '@/router'
  import { downloadProgress } from '@/pseudovuex/siblingLinks'
  import DownloadMenu from '@/components/Storage/DownloadMenu.vue'
  import { isOfflineDirectSigner } from '@cosmjs/proto-signing'
  import type IUploadQueue from '@/interfaces/IUploadQueue'
  import { FileUploadHandler } from 'jackal.js'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IProcessable {
    items: DataTransferItemList
    files: FileList
  }

  interface IDataStore {
    topBarElements: string[]
    initComplete: Ref<boolean>
    firstToLast: Ref<boolean>
    hasActiveStorage: Ref<boolean>
    bootDone: Ref<boolean>
    dragging: Ref<boolean>
    isLedger: Ref<boolean>
  }

  const data: IDataStore = {
    topBarElements: ['breadcrumbs'],
    initComplete: ref(false),
    firstToLast: ref(true),
    hasActiveStorage: ref(false),
    bootDone: ref(false),
    dragging: ref(false),
    isLedger: ref(false)
  }

  const downloadCount = computed(
    () => Object.keys(downloadProgress.value).length
  )
  const queueList = computed(() => Object.keys(props.activeStore.uploadQueue))

  function dragOn() {
    data.dragging.value = true
  }

  function dragOff() {
    data.dragging.value = false
  }

  async function doDrop(e: DragEvent) {
    data.dragging.value = false
    await processQueuePrep(e.dataTransfer as DataTransfer)
  }

  async function processQueuePrep(toQueue: IProcessable) {
    const preQueue: File[] = []

    if (toQueue.items?.length && toQueue.items[0].kind === 'file') {
      const { items } = toQueue
      preQueue.push(
        ...[...items]
          .filter(
            (file) =>
              file.kind === 'file' &&
              !queueList.value.includes(file.getAsFile()?.name || '')
          )
          .map((item) => item.getAsFile() as File)
      )
    } else if (toQueue.files?.length) {
      const { files } = toQueue
      preQueue.push(
        ...[...files].filter((file) => !queueList.value.includes(file.name))
      )
    } else {
      console.warn('is something wrong in processQueuePrep ???')
    }

    const preppedQueue: IUploadQueue = {}
    for (let file of preQueue) {
      preppedQueue[file.name] = await FileUploadHandler.trackFile(
        file,
        props.activeStore.getFileParent()
      )
    }

    console.dir(preppedQueue)
    props.activeStore.addToQueue(preppedQueue)
  }

  async function initStorage() {
    if (!(await hasStorage())) {
      return false
    }
    triggerLoadingEvent('Readying The Den')
    const msg = props.activeStore.globalStorage.makeStorageInitMsg()
    const readyToBroadcast =
      await props.activeStore.globalFileIo.rawGenerateInitialDirs(msg, ['Home'])
    triggerLoadingEvent('Rounding Up The Pups', true)
    await props.activeStore.globalWallet
      .getProtoHandler()
      .debugBroadcaster(readyToBroadcast, { memo: '', step: false })
      .catch((err) => {
        console.warn(err)
        triggerLoadingEvent()
      })
    props.activeStore.globalWallet.setStorageInitStatus(true)
    data.initComplete.value = true
    await bootStorage()
  }

  async function bootStorage() {
    if (!props.activeStore.currDir) {
      props.activeStore.setCurrDir(
        await props.activeStore.globalFileIo.downloadFolder('s/Home')
      )
    }
    while (!props.activeStore.currDir) {}
    triggerLoadingEvent()
    data.bootDone.value = true
  }

  async function hasStorage() {
    const { bytes } = await props.activeStore.getCurrentStorageLevel()
    if (bytes > 0) {
      return true
    } else {
      await router.push('/billing')
      triggerAlertsEvent('Must Purchase Storage First', true)
      return false
    }
  }

  onMounted(async () => {
    while (!props.activeStore) {}
    data.hasActiveStorage.value = true

    if (!isOfflineDirectSigner(props.activeStore.globalWallet.getSigner())) {
      data.isLedger.value = true
    } else if (props.activeStore.globalWallet.getStorageInitStatus()) {
      /** I blame Marston for this */
      if (!(await hasStorage())) {
        return false
      }
      triggerLoadingEvent('Joining The Pack')
      await props.activeStore.globalFileIo
        .verifyFoldersExist(['Home'])
        .catch((err: Error) => {
          console.error(err)
        })
      data.initComplete.value = true
      await bootStorage()
    }
  })
  onUnmounted(() => {
    downloadProgress.value = {}
  })
</script>

<style lang="scss" scoped>
  .main-container:not(.dropzone) .dragndrop {
    position: relative;
    z-index: 9;
  }

  .dropzonemask {
    position: fixed;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    background: var(--clr-app-bg);
    opacity: 0;
    transition: opacity 0.2s ease;
    z-index: 9;
  }

  .main-container.dropzone .dropzonemask {
    width: 100%;
    opacity: 0.6;
  }
</style>
