<template>
  <template v-if="props.isLine">
    <td
      class="svg"
      tabindex="0"
    >
      <button
        type="button"
        class="tooltip-toggle"
        aria-pressed="false"
        @click="previewFile"
      >
        <component :is="fileSvgList[data.fileShortType] || fileSvgList['fallback']" />
        <span class="tooltip-container">
          <span class="tool-tip">
            <span aria-hidden="true">Click to </span>
            Preview
          </span>
        </span>
      </button>
      <FileModal
        v-if="data.previewFileSrc.value"
        :dataUrl="data.previewFileSrc.value"
        @dismiss="closePreview"
      />
    </td>
    <td class="forcewrap">{{ props.meta.name }}</td>
    <td>{{ formatFileSize(props.meta.size) }}</td>
    <td
      v-outside="closeOptions"
    >
      <!-- Dropdown -->
      <button
        type="button"
        class="disclosure-toggle menu"
        aria-controls=""
        aria-expanded="false"
        @click="openOptions($event.currentTarget)"
      >
        <component class="optionIcon" :is="miscSvgList['options']" />
      </button>
      <OptionsMenu
        v-if="data.dropdownOpen.value"
        :menuItems="data.menuItems"
        @selectFunc="callMenuFunc($event)"
      />
      <!-- Dropdown -->
    </td>
  </template>

  <template v-else>
    <li class="box">
      <span class="icon file">
        <component :is="fileSvgList[data.fileShortType] || fileSvgList['fallback']" />
      </span>
      <span class="text">
        <ul>
          <li class="name">{{ props.meta.name }}</li>
          <li class="size">{{ formatFileSize(props.meta.size) }}</li>
          <li class="preview">
            <button
              type="button"
              class="preview"
              tabindex="0"
              @click="previewFile"
            >
              <span aria-hidden="true">Click to </span>Preview
            </button>
          </li>
        </ul>
      </span>
      <!-- Dropdown -->
      <div v-outside="closeOptions" class="disclosure-container">
          <button
            type="button"
            class="disclosure-toggle"
            aria-controls=""
            aria-expanded="false"
            @click="openOptions($event.currentTarget)"
          >
            <component class="optionIcon" :is="miscSvgList['options']" />
          </button>
          <div class="disclosure-content">
          <OptionsMenu
            v-if="data.dropdownOpen.value"
            :menuItems="data.menuItems"
            @selectFunc="callMenuFunc($event)"
          />
  
        </div>
        <!-- Dropdown -->
        <FileModal
          v-if="data.previewFileSrc.value"
          :dataUrl="data.previewFileSrc.value"
          @dismiss="closePreview"
        />
        </div>
    </li>
  </template>
</template>

<script setup lang="ts">
import FileModal from '@/components/Modals/FileModal.vue'
import OptionsMenu from '@/components/OptionsMenu.vue'

import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { IFileDownloadHandler, IFileMeta } from 'jackal.js'
import { fileSvgList, miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerLoadingEvent } from '@/helpers/eventBus'
import { downloadAsFile, toggleAriaExpanded } from '@/helpers/util'
import { downloadProgress } from '@/pseudovuex/siblingLinks'
import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'

const props = defineProps<{
  activeStore: IPseudovuex,
  meta: IFileMeta,
  isLine: boolean
}>()

interface IDataStore {
  fileShortType: string,
  menuItems: IOptionsMenuItem[],
  previewFileSrc: Ref<string>,
  dropdownOpen: Ref<boolean>
}

if (!props.activeStore.currDir) throw new Error('No CurrDir')
const data: IDataStore = {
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
    }
  ],
  previewFileSrc: ref(''),
  dropdownOpen: ref(false)
}

let filesTable: Element

async function callMenuFunc (funcName: string) {
  console.log('funcName', funcName)
  switch (funcName) {
    case 'downloadFile':
      await downloadFile()
      break
    case 'deleteFile':
      await deleteFile()
      break
    default:
      console.error('Function Selection Error')
  }
}
async function downloadFile () {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  const { name } = props.meta
  downloadProgress.value[name] = { track: 0 }
  const handler = await props.activeStore.globalFileIo.downloadFile(
    {
      hexAddress: await props.activeStore.currDir.getChildMerkle(name),
      owner: props.activeStore.globalWallet.getJackalAddress(),
      isFolder: false
    },
    downloadProgress.value[name]
  ) as IFileDownloadHandler
  const file = await handler.receiveBacon()
  props.activeStore.cacheCompletedDownload(file)
  downloadAsFile(file)
}
async function previewFile () {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  const {name} = props.meta
  downloadProgress.value[name] = {track: 0}
  const handler = await props.activeStore.globalFileIo.downloadFile(
    {
      hexAddress: await props.activeStore.currDir.getChildMerkle(name),
      owner: props.activeStore.globalWallet.getJackalAddress(),
      isFolder: false
    },
    downloadProgress.value[name]
  ) as IFileDownloadHandler
  const file = await handler.receiveBacon()
  props.activeStore.cacheCompletedDownload(file)
  data.previewFileSrc.value = URL.createObjectURL(file)
}
function closePreview () {
  URL.revokeObjectURL(data.previewFileSrc.value)
  data.previewFileSrc.value = ''
}
function formatFileSize (size: number) {
  const kb = 1000
  const mb = kb * 1000
  const gb = mb * 1000
  // raw size is in Bytes
  let fileSize
  let fileUnit
  switch (true) {
    case (size >= gb):
      fileSize = size / gb
      fileUnit = 'GB'
      break
    case (size >= mb):
      fileSize = size / mb
      fileUnit = 'MB'
      break
    case (size >= kb):
      fileSize = size / kb
      fileUnit = 'KB'
      break
    default:
      fileSize = size
      fileUnit = 'B'
      break
  }
  return `${fileSize.toFixed(2)} ${fileUnit}`
}
async function deleteFile () {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  triggerLoadingEvent('Deleting File')

  const readyToBroadcast = await props.activeStore.globalFileIo.rawDeleteTargets([
      {
        location: props.activeStore.getFileParent(),
        name: props.meta.name
      }
    ],
    props.activeStore.currDir
  )
  triggerLoadingEvent('Pushing Folder Update To Protocol', true)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster(readyToBroadcast, {})
    .catch(err => {
      console.warn(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}
function openOptions (target: any) {
  toggleAriaExpanded(filesTable, target as Element)
  data.dropdownOpen.value = true
}
function closeOptions () {
  data.dropdownOpen.value = false
}

onMounted(() => {
  filesTable = document.getElementsByClassName('files-table')[0]
})
</script>

<style lang="scss"></style>
