<template>
  <div class="storage-dashboard">
    <TopInfoBar
      :activeStore="props.activeStore"
      :components="data.topBarElements.value"
    />
    <div
      :class="{ dropzone: data.dragging.value }"
      class="main-container"
      @dragenter.prevent="dragOn"
      @dragover.prevent="dragOn"
      @drop.prevent="doDrop"
    >
      <main>
        <h1>Storage</h1>
        <template v-if="!props.activeStore.selectedWallet">
          <p>A wallet must be connected first.</p>
        </template>
        <template v-else>
          <template v-if="data.isLedger.value">
            <p>
              We apologize, Ledger is not supported for storage at this time.
            </p>
          </template>
          <template v-else>
            <template
              v-if="!props.activeStore.globalWallet.getStorageInitStatus()"
            >
              <div>
                <p>Initialize Service?</p>
                <button class="primary-btn" @click="initStorage">Run</button>
              </div>
            </template>
            <template v-else-if="props.activeStore.globalWallet.getStorageInitStatus() && props.activeStore.currDir">
              <ul aria-labelledby="tablabel" class="automatic" role="tablist">
                <li>
                  <button
                    id="storage-tab"
                    aria-controls="storagetabpanel"
                    aria-selected="true"
                    class="primary-btn"
                    role="tab"
                    type="button"
                    @click="changeActiveTab($event.currentTarget)"
                  >
                    <h2>My Drive</h2>
                  </button>
                </li>
<!--                <li>-->
<!--                  <button-->
<!--                    id="shared-tab"-->
<!--                    aria-controls="sharedtabpanel"-->
<!--                    aria-selected="false"-->
<!--                    class="primary-btn"-->
<!--                    role="tab"-->
<!--                    tabindex="-1"-->
<!--                    type="button"-->
<!--                    @click="changeActiveTab($event.currentTarget)"-->
<!--                  >-->
<!--                    <h2>Shared Files</h2>-->
<!--                  </button>-->
<!--                </li>-->
<!--                <li>-->
<!--                  <button-->
<!--                    id="starred-tab"-->
<!--                    aria-controls="starredtabpanel"-->
<!--                    aria-selected="false"-->
<!--                    class="primary-btn"-->
<!--                    role="tab"-->
<!--                    tabindex="-1"-->
<!--                    type="button"-->
<!--                    @click="changeActiveTab($event.currentTarget)"-->
<!--                  >-->
<!--                    <h2>Starred Files</h2>-->
<!--                  </button>-->
<!--                </li>-->
                <!--          <li aria-hidden="true" class="spacer" role="presentation">-->
                <!--            &lt;!&ndash; leave empty as last item&ndash;&gt;-->
                <!--          </li>-->
              </ul>
              <div
                v-if="data.currentTab.value === 'storagetabpanel'"
                id="storagetabpanel"
                aria-labelledby="storage-tab"
                role="tabpanel"
                tabindex="0"
              >
                <div class="popup-content">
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
              </div>
              <div
                v-if="data.currentTab.value === 'sharedtabpanel'"
                id="sharedtabpanel"
                aria-labelledby="shared-tab"
                role="tabpanel"
                tabindex="0"
              >

                <template>
                  <ul aria-labelledby="tablabel" class="automatic" role="tablist">
                    <li>
                      <button
                        id="storage-tab"
                        aria-controls="storagetabpanel"
                        aria-selected="true"
                        class="primary-btn"
                        role="tab"
                        type="button"
                        @click="changeActiveSharedTab($event.currentTarget)"
                      >
                        <h2>My Drive</h2>
                      </button>
                    </li>
                    <li>
                      <button
                        id="shared-tab"
                        aria-controls="sharedtabpanel"
                        aria-selected="false"
                        class="primary-btn"
                        role="tab"
                        tabindex="-1"
                        type="button"
                        @click="changeActiveSharedTab($event.currentTarget)"
                      >
                        <h2>Shared Files</h2>
                      </button>
                    </li>
                    <!--          <li aria-hidden="true" class="spacer" role="presentation">-->
                    <!--            &lt;!&ndash; leave empty as last item&ndash;&gt;-->
                    <!--          </li>-->
                  </ul>
                  <div
                    v-if="data.currentSharedTab.value === 'sharedtabpanel'"
                    id="sharedtabpanel"
                    aria-labelledby="shared-tab"
                    role="tabpanel"
                    tabindex="0"
                  >

                    <!--            TODO - SHARING HERE-->

                  </div>
                  <div
                    v-if="data.currentSharedTab.value === 'starredtabpanel'"
                    id="starredtabpanel"
                    aria-labelledby="starred-tab"
                    role="tabpanel"
                    tabindex="0"
                  >

                    <!--            TODO - STARS HERE-->

                  </div>
                </template>

                <!--            TODO - SHARING HERE-->

              </div>
              <div
                v-if="data.currentTab.value === 'starredtabpanel'"
                id="starredtabpanel"
                aria-labelledby="starred-tab"
                role="tabpanel"
                tabindex="0"
              >

                <!--            TODO - STARS HERE-->

              </div>
            </template>
          </template>
        </template>
      </main>
      <template
        v-if="
          props.activeStore.selectedWallet &&
          props.activeStore.globalWallet.getStorageInitStatus() &&
          data.bootDone.value
        "
      >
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
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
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
  import { FileUploadHandler } from '@jackallabs/jackal.js'
  import { toggleAriaSelected } from '@/helpers/util'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IProcessable {
    items: DataTransferItemList
    files: FileList
  }

  interface IDataStore {
    currentTab: Ref<string>
    currentTabParentId: Ref<string>
    currentSharedTab: Ref<string>
    currentSharedTabParentId: Ref<string>
    topBarElements: Ref<string[]>
    firstToLast: Ref<boolean>
    bootDone: Ref<boolean>
    dragging: Ref<boolean>
    isLedger: Ref<boolean>
  }

  const data: IDataStore = {
    currentTab: ref('storagetabpanel'),
    currentTabParentId: ref('storage-tab'),
    currentSharedTab: ref('storagetabpanel'),
    currentSharedTabParentId: ref('storage-tab'),
    topBarElements: ref([]),
    firstToLast: ref(true),
    bootDone: ref(false),
    dragging: ref(false),
    isLedger: ref(false)
  }

  const downloadCount = computed(
    () => Object.keys(downloadProgress.value).length
  )
  const queueList = computed(() => Object.keys(props.activeStore.uploadQueue))

  watch(
    () => props.activeStore.selectedWallet,
    async (to, from) => {
      console.log('watching')
      console.log('from', from)
      console.log('to', to)

      if (to) {
        await initStorage()
      } else {
        data.topBarElements.value = []
        data.bootDone.value = false
      }
    }
  )

  function changeActiveTab(target: any): void {
    if (data.currentTabParentId.value === target.id) {
      /* do nothing */
    } else {
      toggleAriaSelected(
        document.getElementById(data.currentTabParentId.value) as HTMLElement
      )
      toggleAriaSelected(target as HTMLElement)
      data.currentTab.value = target.getAttribute('aria-controls')
      data.currentTabParentId.value = target.id
    }
  }
  function changeActiveSharedTab(target: any): void {
    if (data.currentSharedTabParentId.value === target.id) {
      /* do nothing */
    } else {
      toggleAriaSelected(
        document.getElementById(data.currentSharedTabParentId.value) as HTMLElement
      )
      toggleAriaSelected(target as HTMLElement)
      data.currentSharedTab.value = target.getAttribute('aria-controls')
      data.currentSharedTabParentId.value = target.id
    }
  }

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
    const baselineFolders = ['Home']
    if (!props.activeStore.globalFileIo) {
      triggerAlertsEvent('Wallet must be connected first!', true)
      return false
    }
    console.log('den')
    const notiStatus = await props.activeStore.notificationEnabled()
    triggerLoadingEvent('Readying The Den')
    if (!isOfflineDirectSigner(props.activeStore.globalWallet.getSigner())) {
      console.log('ledger')
      data.isLedger.value = true
    }
    if (await hasStorage()) {
      console.log('has storage')
      if (!notiStatus) {
        /* TODO - FIX THIS */
        // props.activeStore.globalNotification.broadcastMakeCounter()
        //   .catch((err: Error) => {
        //     alert(err)
        //   })
      }
      if (props.activeStore.globalWallet.getStorageInitStatus()) {
        await props.activeStore.globalFileIo
          .migrate(baselineFolders)
          .catch((err: Error) => {
            console.error(err)
            alert(err)
          })
      } else {
        const msg = props.activeStore.globalStorage.makeStorageInitMsg()
        const readyToBroadcast =
          await props.activeStore.globalFileIo.rawGenerateInitialDirs(
            msg,
            baselineFolders
          )
        if (!notiStatus) {
          readyToBroadcast.push(props.activeStore.globalNotification.makeCounter())
        }

        await props.activeStore.globalWallet
          .getProtoHandler()
          .debugBroadcaster(readyToBroadcast, { memo: '', step: false })
          .catch((err) => {
            console.warn(err)
            triggerLoadingEvent()
            triggerAlertsEvent(err, true)
          })
      }
      console.log('folder')
      await props.activeStore
        .setCurrentFolder('s', 'Home')
        .catch((err: Error) => {
          console.error(err)
          alert(err)
        })
      console.log('currDir')
      while (!props.activeStore.currDir) {
        /** continue */
      }
      console.log(props.activeStore.currDir)
      console.log(props.activeStore.globalWallet.getStorageInitStatus())
      data.topBarElements.value = ['breadcrumbs']
      triggerLoadingEvent()
      data.bootDone.value = true
    } else {
      console.log('no has storage')
      return false
    }
  }

  async function hasStorage() {
    const { bytes } = await props.activeStore.getCurrentStorageLevel()
    if (bytes > 0) {
      return true
    } else {
      await router.push('/billing')
      triggerAlertsEvent('Must Purchase Storage First', true)
      triggerLoadingEvent()
      return false
    }
  }

  onMounted(async () => {
    while (!props.activeStore) {
      /** continue */
    }
    if (props.activeStore.selectedWallet) {
      await initStorage()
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
