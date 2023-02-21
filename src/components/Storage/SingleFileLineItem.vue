<template>
    <td
      class="svg"
      tabindex="0"
      @click="previewFile(true)"
      @focusout="previewFile(false)"
      @keydown.esc="previewFile(false)"
    >
      <button type="button" class="tooltip-toggle" aria-pressed="false">
        <component :is="fileSvgList[data.fileShortType] || fileSvgList['fallback']" />
        <span class="tooltip-container">
<!--          <span class="file-type">{{ data.fileShortType.toUpperCase() || 'Unknown' }} </span>-->
          <span class="file-type">TBD</span>
          <span class="tool-tip">
            <span aria-hidden="true">Click to </span> preview</span>
        </span>
      </button>

    </td>
    <td>{{ props.meta.name }}</td>
    <td>{{ formatFileSize(props.meta.size) }}</td>
    <td>
      <button
        type="button"
        class="disclosure-toggle menu"
        aria-controls=""
        aria-expanded="false"
        @click="toggleOptions($event.currentTarget)"
      >
        <component class="optionIcon" :is="miscSvgList['options']" />
      </button>
      <div v-if="data.dropdownOpen.value" class="disclosure-container">
        <transition name="fade" appear>
          <ul class="dropdown">
            <li
              v-for="(item, index) in data.menuItems"
              :key="index"
              class="dropdown-item"
              @click="callMenuFunc(item.func)"
            >
            <button type="button">
              <component :is="miscSvgList[item.svg]"/>
              <span> {{ item.label }} </span>
            </button>
            </li>
          </ul>
        </transition>
      </div>
      <!-- Dropdown -->
      <FileModal v-if="data.previewImg.value || data.previewFileSrc.value" :dataUrl="dataUrl" />
    </td>

</template>

<script setup lang="ts">
import FileModal from '@/components/Modals/FileModal.vue'

import { computed, ref } from 'vue'
import type { Ref } from 'vue'
import type { IFileDownloadHandler, IFileMeta } from 'jackal.js'
import { fileSvgList, miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerLoadingEvent } from '@/helpers/eventBus'
import { toggleAria } from '@/helpers/util'

const props = defineProps<{ activeStore: IPseudovuex, meta: IFileMeta }>()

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

const dataUrl = computed(() => data.previewImg.value || data.previewFileSrc.value)

async function callMenuFunc (funcName: string) {
  console.log('hit')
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
  const handler = await props.activeStore.globalFileIo.downloadFile(
    {
      hexAddress: await props.activeStore.currDir.getChildMerkle(props.meta.name),
      owner: props.activeStore.globalWallet.getJackalAddress(),
      isFolder: false
    },
    0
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
      {
        hexAddress: await props.activeStore.currDir.getChildMerkle(props.meta.name),
        owner: props.activeStore.globalWallet.getJackalAddress(),
        isFolder: false
      },
      0
    ) as IFileDownloadHandler
    const file = await handler.receiveBacon()
    const fileType = file.type.split('/')[0]
    // const newBlob = new Blob([new Uint8Array(await file.arrayBuffer())], {
    //   type: file.type
    // })
    if (fileType === 'image') {
      data.previewImg.value = URL.createObjectURL(file)
    } else {
      data.previewFileSrc.value = URL.createObjectURL(file)
    }
  }
  props.activeStore.updateLoadingStatus(false)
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
  // if (size > 1073741824) {
  //   fileSize = size / 1073741824
  //   fileUnit = 'GB'
  // } else if (size > 1048576) {
  //   fileSize = size / 1048576
  //   fileUnit = 'MB'
  // } else if (size > 1024) {
  //   fileSize = size / 1024
  //   fileUnit = 'KB'
  // } else {
  //   fileSize = size
  //   fileUnit = 'B'
  // }
  return `${fileSize.toFixed(2)} ${fileUnit}`
}
async function deleteFile () {
  if (!props.activeStore.currDir) throw new Error('No CurrDir')
  props.activeStore.updateLoadingStatus(true)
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
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster(readyToBroadcast)
    .catch(err => {
      console.warn(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
  props.activeStore.updateLoadingStatus(false)
}
function toggleOptions (target: any) {
  const table = document.getElementsByClassName('files-table')[0]
  data.dropdownOpen.value = toggleAria(table, target as Element)
}
</script>

<style lang="scss"></style>
