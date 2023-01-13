<template>
  <ul class="file">
    <li
      class="svg"
      tabindex="0"
      @click="previewFile(true)"
      @focusout="previewFile(false)"
      @keydown.esc="previewFile(false)"
    >
      <component :is="fileSvgList[data.fileShortType] || fileSvgList['fallback']" />
      <span class="tooltiptext">Click to preview</span>
    </li>
    <li @click="downloadFile">
      <ul>
        <li>{{ props.meta.name }}</li>
<!--        <li>{{ data.fileShortType.toUpperCase() || 'Unknown' }} File</li>-->
        <li>{{ formatFileSize(props.meta.size) }}</li>
      </ul>
    </li>
    <li>
      <!-- Dropdown -->
      <div
        class="dropdown-container"
        @mouseenter="toggleDropDown(true)"
        @mouseleave="toggleDropDown(false)"
      >
        <component class="optionIcon" :is="miscSvgList['options']" />
        <transition name="fade" appear>
          <ul class="dropdown">
            <li
              v-for="(item, index) in data.menuItems"
              :key="index"
              class="dropdown-item"
              @click="item.func"
            >
              <component :is="miscSvgList[item.svg]"/>
              <span>{{ item.label }}</span>
            </li>
          </ul>
        </transition>
      </div>
      <!-- Dropdown -->
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref, Ref } from 'vue'
import type { IFileDownloadHandler, IFileMeta } from 'jackal.js'
import { fileSvgList, miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex, meta: IFileMeta }>()
console.log(props.meta.type)
interface menuItem {
  svg: string,
  label: string,
  func: string
}
interface IDataStore {
  // files: Ref<{ [key: string]: IFileMeta }>,
  fileShortType: string,
  menuItems: menuItem[],
  previewImg: Ref<string>,
  previewFileSrc: Ref<string>,
  dropdownOpen: Ref<boolean>
}

if (!props.activeStore.currDir) throw new Error('No CurrDir')
const data: IDataStore = {
  // files: ref(props.activeStore.currDir.getChildFiles()),
  fileShortType: props.meta.type.split('/')[1] || '',
  menuItems: [
    {
      svg: 'download',
      label: 'Download',
      func: 'downloadFile'
    },
    {
      svg: 'delete',
      label: 'Delete',
      func: 'deleteFile'
    },
  ],
  previewImg: ref(''),
  previewFileSrc: ref(''),
  dropdownOpen: ref(false)
}

async function downloadFile () {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  const handler = await props.activeStore.globalFileIo.downloadFile(
      await props.activeStore.currDir.getChildMerkle(props.meta.name),
      props.activeStore.globalWallet.getJackalAddress(),
      false
    ) as IFileDownloadHandler
  const file = await handler.receiveBacon()
  const aTag: any = document.createElement('a')
  aTag.href = URL.createObjectURL(file)
  aTag.download = file.name
  aTag.target = 'download-shell'
  aTag.click()
}
async function previewFile (status: boolean) {
  props.activeStore.updateLoadingStatus(true)
  if (!status) {
    data.previewImg.value = ''
    data.previewFileSrc.value = ''
  } else {
    if (!props.activeStore.currDir) throw new Error('No CurrDir')
    const handler = await props.activeStore.globalFileIo.downloadFile(
      await props.activeStore.currDir.getChildMerkle(props.meta.name),
      props.activeStore.globalWallet.getJackalAddress(),
      false
    ) as IFileDownloadHandler
    const file = await handler.receiveBacon()
    const fileType = file.type.split('/')[0]
    const newBlob = new Blob([new Uint8Array(await file.arrayBuffer())], {
      type: file.type
    })
    if (fileType === 'image') {
      data.previewImg.value = URL.createObjectURL(newBlob)
    } else {
      data.previewFileSrc.value = URL.createObjectURL(newBlob)
    }
  }
  props.activeStore.updateLoadingStatus(false)
}
function formatFileSize (size: number) {
  // raw size is in Bytes
  let fileSize
  let fileUnit
  if (size > 1073741824) {
    fileSize = size / 1073741824
    fileUnit = 'GB'
  } else if (size > 1048576) {
    fileSize = size / 1048576
    fileUnit = 'MB'
  } else if (size > 1024) {
    fileSize = size / 1024
    fileUnit = 'KB'
  } else {
    fileSize = size
    fileUnit = 'B'
  }
  return `${fileSize.toFixed(2)} ${fileUnit}`
}
function toggleDropDown (status: boolean) {
  data.dropdownOpen.value = status
}
async function deleteFile () {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  props.activeStore.updateLoadingStatus(true)
  await props.activeStore.globalFileIo.deleteTargets([
    {
      location: props.activeStore.getFileParent(),
      name: props.meta.name
    }
  ],
  props.activeStore.currDir
  )
  props.activeStore.updateLoadingStatus(false)
}
</script>

<style scoped lang="scss">
.file {
  box-sizing: border-box;
  height: 80px;
  width: 100%;
  display: inline-grid;
  cursor: pointer;
  grid-template-columns: 80px auto 130px 100px 100px;
  padding-right: 12px;
  border-radius: 12px;
  border-style: solid;
  border-width: 1px;
  border-color: rgba(0, 0, 0, 0);
}

.file:hover {
    //background-color: #0B152C;
    background-color: var(--rightmenu-contents-background-color);
    border-style: solid;
    border-width: 1px;
    border-color: #172138;
    color: var(--app-text-color);
}

.file:hover > .ftext {
  color: #e6e6e6;
}

.svg {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  position: relative;
  z-index: 0;
}
.svg .tooltiptext {
  opacity: 0;
  width: 120px;
  bottom: -12px;
  left: 50%;
  margin-left: -60px;
  position: absolute;
  background: #078286;
  border-radius: 16px;
  text-align: center;
  font-size: 13px;
  padding: 2px;
  transition: all 0.3s ease-out;
}
.svg:hover .tooltiptext {
  opacity: 0.7;
}
.svg:focus-visible {
  outline: none;
}

.file > .svg > svg {
  height: 60%;
  width: 100%;
  aspect-ratio: 1/1;
}

.file-name {
  padding-left: 1rem;
  padding-right: 3rem;
}

.filtext {
  cursor: pointer;
  display: flex;
  align-items: center;
  overflow-wrap: break-word;
  word-wrap: break-word;
  word-break: break-all;
}

.file-file-count {
  color: #757b87;
}
.optionIcon:hover {
  fill: rgba(255, 255, 255, 0.5);
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 8px;
}

.preview-container {
  position: absolute;
  width: 100vw;
  height: 100vh;
  margin: auto;
  top: 0;
  left: 0;
  z-index: 1;
  background: rgba(4, 13, 32, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
}
.preview-container img {
  max-width: 400px;
}

iframe {
  border: none !important;
}

.dropdown-container {
  position: relative;
  display: flex;
  align-items: center;
}
.fade-enter-active {
  transition: all 0.3s ease-out;
}
.fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}
.fade-enter-from,
.fade-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}

.popup {
  position: absolute;
  top: 0;
  left: 0;
  background: #040d2185;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  color: #cdcdcd;
}
.popup-content {
  padding: 1.5rem 2rem;
  padding-right: 3rem;
  z-index: 1;
  background: #0b152c;
  border: 1px solid #078286;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1rem;
  position: relative;
}
.popup-content:focus-visible {
  outline: none;
}

.allow-section input {
  width: 70%;
  height: 25px;
  background: #172138;
  border: 1px solid #757b87;
  padding: 1px;
  padding-left: 10px;
  border-radius: 5px;
  color: #e6e6e6;
}
.allow-section input:focus-visible {
  outline: none;
  border-bottom: 1px solid white;
}

.allow-section button {
  width: 20%;
  margin: 10px;
}
.recipient {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin: 10px 0;
}
.sharing-file-name {
  color: white;
  border-bottom: 1px solid white;
}
.close-popup {
  position: absolute;
  top: 0;
  right: 0;
  margin-top: 6px;
  margin-right: 14px;
  font-weight: 800;
  font-size: 19px;
}
#download-links {
  visibility: hidden;
}
</style>
