<template>
  <aside ref="component" class="storage-menu">
    <div class="box">
      <!-- <div id="app-wallet" class="wallet">
        <WalletIcon @click="triggerTest" />
        <p class="grey-text">{{ standardizeName(props.activeStore.getPrimaryRns()) }}</p>
      </div>
      <div v-if="storeSettings.showMenu.value" class="settings-menu">
        <span>Preferred RNS</span>

        <select v-model="storeSettings.rns">
          <option>{{ standardizeName(props.activeStore.getPrimaryRns()) }}</option>
          <option v-for="(rns, index) in props.activeStore.getAllOwnedRnsNames()" :key="index"> {{ rns }}</option>
        </select>
        <span>Preferred Provider</span>
        <input v-model="storeSettings.provider">
        <button @click="saveSettings">Save</button>
      </div>
      <div class="balances">
        <h3>Wallet Balances</h3>
        <div class="token">
          <img class="token-icon" src="../../assets/tokens/jkl_token_icon.png" />
          <div class="token-info">
            <p>Jackal</p>
            <p class="grey-text">{{ data.jklBalance.value }} JKL</p>
          </div>
        </div>
      </div> -->

      <div class="uploads">
        <h2>Upload Files</h2>
        <div class="dropzone" :class="data.dragging.value && 'active'" @dragover="dragover" @dragleave="dragleave" @drop="doDrop">
          <div v-if="!queueBlocklist.length" class="waiting" :class="data.dragging.value && 'active'">
            <UploadIcon/>
            <div class="dragndrop">
              <p class="grey-text">Drag and drop files</p>
            </div>
          </div>
          <div v-else-if="getQueue.length" class="ready">
            <template v-if="data.uploadingInProgress.value">
              <img v-if="getCurrMode === 'dark'" class="loading-animation" src="../../assets/images/jackal_loader_light.gif" />
              <img v-else class="loading-animation" src="../../assets/images/jackal_loader_dark.gif" />
            </template>
            <div v-else class="queue-list">
              <div v-for="(name, index) in queueBlocklist" :key="index" class="file" >
                <span>{{ truncate(name) }}</span><span>test</span>
                <button @click="stripFromQueue" :id="name"><component :is="miscSvgList['cancel']" :key="index" /></button>
              </div>
            </div>
            <button :disabled="data.uploadingInProgress.value" @click="betterProcessUploads" class="primary-btn">{{ data.uploadingInProgress.value ? "Uploading..." : "Encrypt & Upload" }}</button>
          </div>
        </div>
        <p class="grey-text">or</p>
            <input id="fileUpload" multiple @change="addSingles" type="file" ref="singleFile" hidden>
            <button @click="triggerPicker" class="primary-btn">Browse Files</button>


            <!-- <p>More Stuff Here</p> -->
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { FileUploadHandler } from 'jackal.js'

import type { Ref } from 'vue'
import type { IFileUploadHandler, TFileOrFFile, IFileMeta, IFolderHandler } from 'jackal.js'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

import { miscSvgList } from '@/helpers/globals'
import { truncate } from '@/helpers/util'
import useEventsBus from '@/helpers/eventBus'
import UploadIcon from '@/assets/svg/UploadIcon.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()
// const emit = defineEmits(['notification'])

interface IDataStore {
  uploadingInProgress: Ref<boolean>,
  dragging: Ref<boolean>,
  jklBalance: Ref<string>
}
interface IStoreSettingsStore {
  showMenu: Ref<boolean>,
  rns: Ref<string>,
  provider: Ref<string>
}

const data: IDataStore = {
  uploadingInProgress: ref(false),
  dragging: ref(false),
  jklBalance: ref(await props.activeStore.getJackalBalance())
}
const storeSettings: IStoreSettingsStore = {
  showMenu: ref(false),
  rns: ref(''),
  provider: ref('')
}
const singleFile: Ref<HTMLElement | null> = ref(null)
const component: Ref<HTMLElement | null> = ref(null)

const { eventEmit } = useEventsBus()
function triggerAlerts (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}

// function saveSettings () {
//   if (storeSettings.rns) {
//     props.activeStore.setPrimaryRns(storeSettings.rns.value)
//   }
//   if (storeSettings.provider) {
//     // props.activeStore.globalFileIo.forceProvider({ ip: storeUpdates.provider.value })
//   }
//   storeSettings.showMenu.value = false
// }
function dragover (e: any) {
  e.preventDefault()
  data.dragging.value = true
}
function dragleave (e: any) {
  e.preventDefault()
  data.dragging.value = false
}
async function doDrop (e: DragEvent) {
  e.preventDefault()
  // for .dropzone styling
  data.dragging.value = false
  await processQueuePrep(e.dataTransfer as DataTransfer)
}

interface IProcessable {
  items: DataTransferItemList,
  files: FileList
}

async function processQueuePrep (toQueue: IProcessable) {
  const preQueue: File[] = []

  if (toQueue.items?.length && toQueue.items[0].kind === 'file') {
    const { items } = toQueue
    preQueue.push(
      ...[...items].filter(file => file.kind === 'file' && !queueBlocklist.value.includes(file.getAsFile()?.name || ''))
        .map(item => item.getAsFile() as File)
    )
  } else if (toQueue.files?.length) {
    const { files } = toQueue
    preQueue.push(
      ...[...files].filter(file => !queueBlocklist.value.includes(file.name))
    )
  } else {
    console.warn('is something wrong in processQueuePrep ???')
  }

  const preppedQueue: IFileUploadHandler[] = await Promise.all(
    preQueue.map(async (file) => {
      return await FileUploadHandler.trackFile(file, props.activeStore.getFileParent())
    }))
  console.dir(preppedQueue)
  props.activeStore.addToQueue(preppedQueue)
}
function triggerPicker () {
    singleFile.value?.click()
}
async function addSingles (e: any) {
  const { files } = e.target
  const dataTransfer = {
    items: files,
    files: files
  }
  await processQueuePrep(dataTransfer as DataTransfer)
}
function stripFromQueue (e: any) {
  props.activeStore.removeFromQueue(e.currentTarget.getName())
}
async function betterProcessUploads () {
  data.uploadingInProgress.value = true
  props.activeStore.updateLoadingStatus(true)

  if (!props.activeStore.uploadQueue.length) {
    return false
  }

  const metas: IFileMeta[] = props.activeStore.uploadQueue.map((handler: TFileOrFFile) => (handler as IFileUploadHandler).getMeta())
  const prevChildren = { ...props.activeStore.currDir?.getChildFiles() }
  props.activeStore.addChildFiles(metas)
  props.activeStore.addToQueue([props.activeStore.currDir as IFolderHandler])
  await props.activeStore.globalFileIo.uploadFiles(
    props.activeStore.uploadQueue,
    props.activeStore.globalWallet.getJackalAddress(),
    prevChildren
  )
  // props.activeStore.addChildFiles(metas)
  props.activeStore.resetQueue()

  data.jklBalance.value = await props.activeStore.getJackalBalance()
  data.uploadingInProgress.value = false
  props.activeStore.updateLoadingStatus(false)
  triggerAlerts('Upload Completed', false)
}
// function triggerNotification (message: string, error: boolean) {
//   emit('notification', {
//     message,
//     error
//   })
// }

const queueBlocklist = computed(() => props.activeStore.uploadQueue.map((meta: TFileOrFFile) => meta.getWhoAmI()))
const getQueue = computed(() => props.activeStore.uploadQueue)
const getCurrMode = computed(() => document.documentElement.getAttribute("curr-mode"))
</script>

<style lang="scss">
aside.storage-menu {
    background: none;
}
aside.storage-menu .box {
    padding: 2rem .5rem 1rem;
}
aside.storage-menu .box .uploads h2 {
    margin: .75rem .5rem 1.5rem;
}

aside.storage-menu .box .uploads h2 + .dropzone {
    text-align:center;
    padding: 2rem .5rem 0;
    border-radius: .5em;
    border: 1px solid transparent;
    position: relative;
    margin:0 0 1rem 0;
}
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

aside.storage-menu .box .uploads h2 + .dropzone .waiting svg + .dragndrop {
    line-height: 0px;
     padding: 1rem 0;
}

aside.storage-menu .box .uploads .grey-text {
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
</style>
