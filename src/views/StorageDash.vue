<template>
    <div v-if="data.hasActiveStorage.value" class="template-container">
      <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />

      <template v-if="data.isLedger.value">
        We apologize, Ledger is not supported for storage at this time.
      </template>

      <template v-else>
        <template v-if="!props.activeStore.globalWallet.getStorageInitStatus()">
          <div class="main-container">
            <main>
              <h1>Storage</h1>
              <p>Initialize Service?</p>
              <button
                class="primary-btn"
                @click="initStorage"
              >
                Run
              </button>
            </main>
          </div>
        </template>

        <template v-if="props.activeStore.globalWallet.getStorageInitStatus() && data.bootDone.value">
          <div
            class="main-container"
            :class="{ dropzone: data.dragging.value }"
            @dragenter.prevent="dragOn"
            @dragover.prevent="dragOn"
            @dragleave.prevent="dragOff"
            @drop.prevent="doDrop"
          >
            <main>
              <h1>Storage</h1>
              <div v-if="data.initComplete.value" class="popup-content">
                <div class="inline-content">
                  <h2>Available Folders</h2>
                  <button class="new-folder-btn" @click="props.activeStore.addAndOpenFolder(false)">
                    + New Folder
                  </button>
                </div>
                <FoldersArea :activeStore="props.activeStore" />
                <h2>Files</h2>
                <FilesArea :activeStore="props.activeStore" />
              </div><!-- /.content -->
            </main>
            <aside>
            
                <StorageMenu
                  :activeStore="props.activeStore"
                  :processQueuePrep="processQueuePrep"
                  :queueList="queueList"
                />
                <DownloadMenu v-if="downloadCount > 0" :activeStore="props.activeStore" />
            
              <StorageUsedBar :activeStore="props.activeStore" />
            </aside>
          </div><!-- main-container -->
        </template>
      </template>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { Ref } from 'vue'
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
  items: DataTransferItemList,
  files: FileList
}

interface IDataStore {
  topBarElements: string[],
  initComplete: Ref<boolean>,
  firstToLast: Ref<boolean>,
  hasActiveStorage: Ref<boolean>,
  bootDone: Ref<boolean>,
  dragging: Ref<boolean>,
  isLedger: Ref<boolean>
}

const data: IDataStore = {
  topBarElements: [
    'breadcrumbs'
  ],
  initComplete: ref(false),
  firstToLast: ref(true),
  hasActiveStorage: ref(false),
  bootDone: ref(false),
  dragging: ref(false),
  isLedger: ref(false)
}

const downloadCount = computed(() => Object.keys(downloadProgress.value).length)
const queueList = computed(() => Object.keys(props.activeStore.uploadQueue))

function dragOn () {
  data.dragging.value = true
}
function dragOff () {
  data.dragging.value = false
}
async function doDrop (e: DragEvent) {
  data.dragging.value = false
  await processQueuePrep(e.dataTransfer as DataTransfer)
}

async function processQueuePrep (toQueue: IProcessable) {
  const preQueue: File[] = []

  if (toQueue.items?.length && toQueue.items[0].kind === 'file') {
    const { items } = toQueue
    preQueue.push(
      ...[...items].filter(file => file.kind === 'file' && !queueList.value.includes(file.getAsFile()?.name || ''))
        .map(item => item.getAsFile() as File)
    )
  } else if (toQueue.files?.length) {
    const { files } = toQueue
    preQueue.push(
      ...[...files].filter(file => !queueList.value.includes(file.name))
    )
  } else {
    console.warn('is something wrong in processQueuePrep ???')
  }

  const preppedQueue: IUploadQueue = {}
  for (let file of preQueue) {
    preppedQueue[file.name] = await FileUploadHandler.trackFile(file, props.activeStore.getFileParent())
  }

  console.dir(preppedQueue)
  props.activeStore.addToQueue(preppedQueue)
}

async function initStorage () {
  if (!(await hasStorage())) return false
  triggerLoadingEvent('Readying The Den')
  const msg = props.activeStore.globalStorage.makeStorageInitMsg()
  const readyToBroadcast = await props.activeStore.globalFileIo.rawGenerateInitialDirs(msg, ['Home'])
  triggerLoadingEvent('Rounding Up The Pups', true)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster(readyToBroadcast, { memo: '', step: false })
    .catch(err => {
      console.warn(err)
      triggerLoadingEvent()
    })
  props.activeStore.globalWallet.setStorageInitStatus(true)
  data.initComplete.value = true
  await bootStorage()
}

async function bootStorage () {
  if (!props.activeStore.currDir) {
    props.activeStore.setCurrDir(
      await props.activeStore.globalFileIo.downloadFile(
        {
          hexAddress: 'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
          owner: props.activeStore.globalWallet.getJackalAddress(),
          isFolder: true
        },
        { track: 0 }
      )
    )
  }
  while (!props.activeStore.currDir) {
    continue
  }
  triggerLoadingEvent()
  data.bootDone.value = true
}

async function hasStorage () {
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
  while (!props.activeStore) {
    continue
  }
  data.hasActiveStorage.value = true

  if (!isOfflineDirectSigner(props.activeStore.globalWallet.getSigner())) {
    data.isLedger.value = true
  } else if (props.activeStore.globalWallet.getStorageInitStatus()) {
    /** I blame Marston for this */
    if (!(await hasStorage())) return false
    triggerLoadingEvent('Joining The Pack')
    await props.activeStore.globalFileIo.verifyFoldersExist(['Home'])
    data.initComplete.value = true
    await bootStorage()
  }
})
onUnmounted(() => {
  downloadProgress.value = {}
})
</script>

<style lang="scss">
//Dear Roy, save us from our transgressions
// I lol'd
.template-container {
  height: 100%;
}
.main-container {
  height: calc(100% - 85px);
}





[curr-mode="light"] aside .box {background:var(--clr-white);color:var(--clr-app-bg);}
aside .storage-menu.box.uploads h2 {
  margin: .75rem .5rem 1.5rem;
  text-align: center;
  
}

aside .storage-menu.box.uploads .dragndrop {
  text-align:center;
  padding: 2rem .5rem;
  border-radius: .5em;
  border: 1px solid transparent;
  position: relative;
  margin:0 0 1rem 0;
  background: var(--clr-app-bg);
}
[curr-mode="light"] aside .storage-menu.box.uploads .dragndrop {background:var(--clr-gray-lavendar)}


.dropzone::after {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--clr-independence);
  opacity: .5;
  border-radius: .5rem;
}
.dropzone.active {
  border: 1px dashed #078286;
}
[curr-mode="light"] .dropzone::after {
  background: var(--clr-gray-lavendar);
}

/* before soemthing is dropped */

.waiting {
  height: 100%;
  width: 100%;
  filter: blur(0px);
  transition: ease-in-out 0.1s;
  position: relative;
  z-index: 1;
}
.waiting p {
  margin:0;
}
.waiting.active {
  filter: blur(5px);
}

aside .box.uploads h2 + .dropzone .waiting svg + .dragndrop {
  line-height: 0px;
  padding: 1rem 0;
}

aside .box.grey-text {
  display: block;
  width: 100%;
  text-align: center;
  font-weight: bolder;
  padding: 1rem 0;
  margin: 0;
}


/* after an item has been added */
.dropzone .ready {
  position:relative;
  z-index:1;
}
.dropzone .ready .queue-list {
  width:100%;
  padding-bottom:1rem;
}


.dropzone .ready .queue-list .file {
  position: relative; /* to position remove control */
  display: block;
  width: 100%;
  line-height: 1;
  background: var(--clr-box-bg);
  margin-bottom: 1rem;
  padding: 1.5em .5rem .5em;
  border-radius: .25rem;
}
[curr-mode="light"] .dropzone .ready .queue-list .file {
  background:#fafafa;
}

.dropzone .ready .queue-list .file span {
  font-size: .85em;
  display: block;
  width: 100%;
  line-height:1.5;
}

/* remove control */
.dropzone .ready .queue-list .file button {
  background: #880808;
  position: absolute;
  height:1rem;
  width:1rem;
  top: .25em;
  right:.25em;
  border-radius: .15rem;
}
[curr-mode="light"] .dropzone .ready .queue-list .file button {
  background: #FAA0A0;
  opacity:.8;
}

.dropzone .ready .queue-list .file button svg {
  position:absolute;
  top:50%;
  left:50%;
  transform:translateX(-50%) translateY(-50%);
}



.primary-btn {
  padding: .5rem 2rem;
  margin:1rem 0;
  width: 100%;
  border-radius: .5rem;
  background-color: #258181;
  color: #FFFFFF;
  font-weight: bold;
  border: 1px solid transparent;
}

.primary-btn:hover {
  cursor: pointer;
  border: 1px solid #078286;
}


.integrations {
  display: flex;
  flex-direction: column;
  padding: 0 2rem;
}
.integration-list {
  display: flex;
  align-items: center;
}
.integration-icon {
  max-width: 50px;
  max-height: 50px;
  margin-right: 1rem;
}
.integration-info {
  line-height: 20px;
}

.loading-animation {
  margin-left: 17%;
  margin-bottom: 10%;
  opacity: 85%;
  max-width: 70%;
}
//plznohaet
.inline-content {
  display:flex;
  align-content: center;
  justify-content: space-between;
}

.inline-content h2,
.inline-content button {
  padding:1rem 0;
  margin:0;
  line-height:1rem;
  position: relative;
}



.new-folder-btn {
    // float: right;
    // padding: 1rem;
    // position: relative;
    // top: -.5rem
}
.tiles.folders li {
    flex:0 0 auto;
    background:none;
    border:none;
}
.tiles.folders button {
    width:100%;
    text-align: center;
    position:relative;
    padding-right:2.5em;
    border-radius:.5rem;
    transition:.3s ease;
}
.tiles.folders .icon {
    width:auto;
    background:none;
}
.tiles.folders .icon svg {
    max-width:300px;
    max-height:300px;
    width:100%;
    height:100px;
    opacity:.25;
    transition:.3s ease;
}
.tiles.folders .text {
    display:block;
    background:none;
    border:none;
    text-align:center;
    color:white;
    font-weight:bolder;
    position:absolute;
    top:50%;
    left:50%;
    transform:translateX(-50%) translateY(calc(-50% + .5em));
}
.tiles.folders button:hover {
    background:var(--clr-box-bg);
}
[curr-mode=light] .tiles.folders button:hover {
    background:#fafafa;
}

.tiles.folders button:hover .icon svg {
    opacity:1;
}
[curr-mode=light] .tiles.folders button .text {
    color:#333333;
}

th.nowrap  {white-space: nowrap;}
th.nowrap svg {float:none}
.mode-toggle {float:right; padding:.5em;  border-radius: .25em;}



.tooltip {
    position: relative;
}

.storageusedbar .tooltip .icon {
    padding-left:.25em;
}
.storageusedbar .tooltip .icon svg {
    height: 1em;
    width: 1em;
}
.tooltip-text {
    position: absolute;
    top: 100%;
    right: 100%;
    background: var(--clr-independence);
    text-align: center;
    padding: 1em;
    opacity: 0;
    transition:.3s;
    border-radius:.25rem;
    line-height:1.5;
}

.tooltip:hover .tooltip-text,
.tooltip:focus .tooltip-text,
.tooltip-text:hover {
    opacity: 1
}

aside {
    justify-content: flex-start;
    align-content: flex-start;
}

aside .box {
    width: 100%;
    margin-bottom: 1rem;
    text-align: center;
    color: var(--clr-gray-lavendar)
}

[curr-mode="light"] .storageusedbar .tooltip .tooltip-text {color:var(--clr-gray-lavendar)}

</style>
