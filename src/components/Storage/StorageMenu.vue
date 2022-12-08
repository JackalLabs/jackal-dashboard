<template>
  <div ref="component" class="storage-menu">
    <div class="contents">
      <div id="app-wallet" class="wallet">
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
      </div>
      <div class="uploads">
        <h3>Upload Files</h3>
        <div class="dropzone" :class="data.dragging.value && 'active'" @dragover="dragover" @dragleave="dragleave" @drop="doDrop">
          <div v-if="!queueBlocklist.length" class="waiting" :class="dragging && 'active'">
            <UploadIcon/>
            <div class="dragndrop">
              <p class="grey-text">Drag and drop files</p>
              <p class="grey-text">or</p>
            </div>
            <input id="fileUpload" multiple @change="addSingles" type="file" ref="singleFile" hidden>
            <button @click="triggerPicker" class="primary-btn">Browse Files</button>
          </div>
          <div v-else-if="getQueue.length" class="ready">
            <img v-if="data.uploadingInProgress.value" class="loading-animation" src="../../assets/images/jackal_loader_light.gif" />
<!--            <img v-if="uploadingInProgress && getCurrMode === 'light'" class="loading-animation" src="../../assets/images/jackal_loader_dark.gif" />-->
            <div v-else-if="!data.uploadingInProgress.value" class="queue-list">
              <div v-for="(name, index) in queueBlocklist" :key="index" class="file" >
                <span>{{ doTruncate(name) }}</span><span>test</span>
                <button @click="stripFromQueue" :id="name"><component :is="miscSvgList['cancel']" :key="index" /></button>
              </div>
            </div>
            <button :disabled="data.uploadingInProgress.value" @click="betterProcessUploads" class="primary-btn">{{ data.uploadingInProgress.value ? "Uploading..." : "Encrypt & Upload" }}</button>
          </div>
        </div>
      </div>
<!--      <div class="integrations">-->
<!--        <h3>Active Integrations</h3>-->
<!--        <div v-for="(item, index) in intItems" :key="index" class="integration-list">-->
<!--          <img class="integration-icon" src="../../public/jkl_token_icon.png" />-->
<!--          <div class="integration-info">-->
<!--            <p>{{ item.title }}</p>-->
<!--            <p class="grey-text">{{ item.description }}</p>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
    </div>
  </div>
</template>

<script setup lang="ts">
import IRnsItem from '@/interfaces/IRnsItem'
import { Options, Vue } from 'vue-class-component'
import { IFileUploadHandler, FileUploadHandler, TFileOrFFile, IFileMeta, IFolderHandler } from 'jackal.js'

import { miscSvgList } from '@/helpers/globals'
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import UploadIcon from '@/assets/svg/UploadIcon.vue'

import { truncate } from '@/helpers/util'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { Ref } from 'vue'
import { computed, ref } from 'vue'
import useEventsBus from '@/helpers/eventBus'


const props = defineProps<{ activeStore: IPseudovuex }>()
const emit = defineEmits(['notification'])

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
function triggerTest () {
  eventEmit('testEvent', { message: 'Hello', error: false })
}
function saveSettings () {
  if (storeSettings.rns) {
    props.activeStore.setPrimaryRns(storeSettings.rns.value)
  }
  if (storeSettings.provider) {
    // props.activeStore.globalFileIo.forceProvider({ ip: storeUpdates.provider.value })
  }
  storeSettings.showMenu.value = false
}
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

  if (toQueue.items?.length) {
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
    console.warn('is something wrong in doDrop ???')
  }

  const preppedQueue: IFileUploadHandler[] = await Promise.all(
    preQueue.map(async (file) => {
      return await FileUploadHandler.trackFile(file, props.activeStore.getFileParent()) as IFileUploadHandler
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
  props.activeStore.addToQueue([...props.activeStore.uploadQueue, props.activeStore.currDir as IFolderHandler])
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
  triggerNotification('Upload Completed', false)
}
function standardizeName (name: string): string {
  return (name.length > 15) ? `${name.substring(0, 8)}...${name.substring(name.length - 1, name.length - 5)}` : name
}
function doTruncate (str: string) {
  return truncate(str)
}
function triggerNotification (message: string, error: boolean) {
  emit('notification', {
    message,
    error
  })
}

const queueBlocklist = computed(() => props.activeStore.uploadQueue.map((meta: TFileOrFFile) => meta.getWhoAmI()))
const getQueue = computed(() => props.activeStore.uploadQueue)
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
$uploadZoneMargins: 34px;
$uploadZoneListHeightModifier: calc(#{$uploadZoneMargins} * 3);
$uploadZoneSides: calc(#{$uploadZoneMargins} * 2);

h3 {
    font-size: 18px;
}

.grey-text {
  color: #757B87;
}

.right-menu {
  display: flex;
  color: #C0C5CE;
  font-style: normal;
  font-weight: 500;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  padding-top: 12px;
  width: 352px;
  max-width: 352px;
  min-width: 352px;
}

.right-menu::-webkit-scrollbar {
    display: none;
}

.contents {
  display: flex;
  margin: 0 0px;
  margin-top: 20px;
  width: 100%;
  flex-direction: column;
  padding: 0px;
  padding-right: 24px;
  gap: 33px;
}
.contents > * {
  background: #0B152C;
  border-radius: 24px;
}
.wallet {
  // background: #040D21;
  // border: 2px solid #19202E; both in App.vue for lightmode toggle
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 1rem;
}
.wallet-icon{
  margin-right: 1rem;
  display: flex;
  align-items: center;
}

.settings-menu {
  display: flex;
  flex-direction: column;
}
.balances {
  padding: 1rem 2rem;
}

.token{
  display: flex;
  align-items: center;
}
.token-icon{
  max-width: 30px;
  max-height: 30px;
  margin-right: 1rem;
}
.token-info{
  line-height: 10px;
}
.uploads {
  padding: 1rem 0.5rem;
}
.uploads h3 {
  padding: 0 2rem;
}
.dropzone {
  height: 250px;
  margin: 24px;
  padding: 1rem 0;
  // background: #040D21; in App.vue for lightmode toggle
  border-radius: 14px;
}
.dropzone.active{
  border: 1px dashed #078286;
}
.waiting {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  filter: blur(0px);
  transition: ease-in-out 0.1s;
}
.waiting.active{
  filter: blur(5px);
}
.dragndrop{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 0px;
}
.ready {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.primary-btn{
  padding: 1rem 2rem;
  border-radius: 14px;
  // border: 1px solid #040D21; in app.vue
  background-color: #078286;
  color: #FFFFFF;
  font-weight: bold;
}

.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}

.queue-list {
  height: calc(100% - #{$uploadZoneListHeightModifier});
  max-width: 80%;
  margin: 0;
  overflow-y: auto;
  padding-right: 12px;
}
.file {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
}
.file span{
  overflow-x: hidden;
  font-size: 14px;
  line-height: 30px;
}
.file button {
  border: 0;
  background: none;
  box-shadow: none;
}
.integrations{
  display: flex;
  flex-direction: column;
  padding: 0 2rem;
}
.integration-list{
  display: flex;
  align-items: center;
}
.integration-icon{
    max-width: 50px;
    max-height: 50px;
    margin-right: 1rem;
}
.integration-info{
  line-height: 20px;
}
.loading-animation{
  margin-left: 17%;
  margin-bottom: 10%;
  opacity: 85%;
  max-width: 70%;
}
</style>
