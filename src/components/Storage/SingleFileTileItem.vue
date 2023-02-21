<template>
  <li class="box">
    <span class="icon">
      <component :is="fileSvgList[data.fileShortType] || fileSvgList['fallback']" />
    </span>
    <span class="text">
      <ul class="tiles">
        <li class="bold">{{ props.meta.name }}</li>
        <li>{{ formatFileSize(props.meta.size) }}</li>
        <li>
          <button
            type="button"
            tabindex="0"
            @click="previewFile(true)"
            @focusout="previewFile(false)"
            @keydown.esc="previewFile(false)"
          >
            <span aria-hidden="true">Click to </span>Preview
          </button>
        </li>
      </ul>
    </span>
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
  </li>
</template>

<script setup lang="ts">
import FileModal from '@/components/Modals/FileModal.vue'

import { computed, ref } from 'vue'
import type { Ref } from 'vue'
import type { IFileDownloadHandler, IFileMeta } from 'jackal.js'
import { fileSvgList, miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerLoadingEvent } from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex, meta: IFileMeta }>()

interface menuItem {
  svg: string,
  label: string,
  func: string
}
interface IDataStore {
  fileShortType: string,
  menuItems: menuItem[],
  previewImg: Ref<string>,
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
//roy
function toggleOptions(target: any /** actually an Element */) {
  // const ourtable = document.getElementsByClassName("files-table");
  // const optionstatus = ourtable[0].getAttribute("data-options");
  //
  // if(optionstatus == null || optionstatus == "undefined" || optionstatus == ""){
  //   ourtable[0].setAttribute("data-options","active");
  // }

  if (target.getAttribute('aria-expanded') === 'true'){
    target.setAttribute('aria-expanded', 'false');
    toggleDropDown(false);
    clearOptions();
  } else {
    target.setAttribute('aria-expanded', 'true');
    toggleDropDown(true);
    // ourtable[0].setAttribute("data-options","active");
  }
}

function clearOptions(){
  const ourtable = document.getElementsByClassName("files-table");
  ourtable[0].setAttribute("data-options","");
}
</script>

<style lang="scss"></style>
