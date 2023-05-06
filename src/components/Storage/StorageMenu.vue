<template>
  <div class="box upload">
    <div v-if="!props.queueList.length" class="waiting" :class="data.dragging.value && 'active'">
      <h2>Upload Files</h2>
      <div class="dragndrop">
        <UploadIcon/>
        <p class="grey-text">Drag and drop files</p>
      </div>
      <p class="grey-text">or</p>
      <input id="fileUpload" multiple @change="addSingles" type="file" ref="singleFile" hidden>
      <button @click="triggerPicker" class="primary-btn">Browse Files</button>
    </div>

    <div v-else class="ready">
      <h2>Upload Files</h2>
      <ul class="file-list">
        <li v-for="(name, index) in props.queueList" :key="index" class="file" >
          <span class="file-name">{{ truncate(name) }}</span>
          <span class="seperator" aria-hidden="true"> | </span>  
          <span class="button">
            <button @click="stripFromQueue" :id="name" class="remove">
              <component :is="miscSvgList['cancel']" :key="index" />
            </button>
          </span>
        </li>
      </ul>
      <button
        :disabled="data.uploadingInProgress.value"
        @click="processUploads"
        class="primary-btn"
      >
        {{ data.uploadingInProgress.value ? "Uploading..." : "Encrypt & Upload" }}
      </button>
    </div>
      


  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import type { Ref } from 'vue'
import type { IFolderHandler } from 'jackal.js'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

import { miscSvgList } from '@/helpers/globals'
import { truncate } from '@/helpers/util'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import UploadIcon from '@/assets/svg/UploadIcon.vue'
import type { IStaggeredTracker, IUploadList } from 'jackal.js/dist/interfaces'

const props = defineProps<{
  activeStore: IPseudovuex,
  processQueuePrep: any,
  queueList: string[]
}>()


interface IDataStore {
  uploadingInProgress: Ref<boolean>,
  dragging: Ref<boolean>,
  jklBalance: Ref<string>
  tracker: Ref<IStaggeredTracker>
}

const data: IDataStore = {
  uploadingInProgress: ref(false),
  dragging: ref(false),
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  tracker: ref({
    complete: 0,
    timer: 120
  })
}
const singleFile: Ref<HTMLElement | null> = ref(null)
// const component: Ref<HTMLElement | null> = ref(null)

function triggerPicker () {
    singleFile.value?.click()
}
async function addSingles (e: any) {
  const { files } = e.target
  const dataTransfer = {
    items: files,
    files: files
  }
  await props.processQueuePrep(dataTransfer as DataTransfer)
}
function stripFromQueue (e: any) {
  props.activeStore.removeFromQueue(e.currentTarget.id)
}
async function processUploads () {
  if (!props.queueList.length) {
    return false
  }
  triggerLoadingEvent('Uploading Files To Network')
  data.uploadingInProgress.value = true

  const existingChildren = props.activeStore.currDir?.getChildFiles() || {}
  const uploadList: IUploadList = {}
  await Promise.all(
    props.queueList.map(async (fileName) => {
      uploadList[fileName] = {
        data: null,
        exists: !!existingChildren[fileName],
        handler: props.activeStore.uploadQueue[fileName],
        key: fileName,
        uploadable: await props.activeStore.uploadQueue[fileName].getForUpload()
      }
    })
  )
  props.activeStore.addQueueToExistingChildren()
  uploadList['..'] = {
    data: null,
    exists: true,
    handler: props.activeStore.currDir as IFolderHandler,
    key: '..',
    uploadable: await props.activeStore.currDir?.getForUpload() as File
  }
  await props.activeStore.globalFileIo.staggeredUploadFiles(uploadList, data.tracker.value)
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
      triggerAlertsEvent('Upload Failed', true)
    })

  props.activeStore.resetQueue()
  data.jklBalance.value = await props.activeStore.getJackalBalance()
  data.uploadingInProgress.value = false
  triggerLoadingEvent()
  triggerAlertsEvent('Upload Completed', false)
}
</script>

<style lang="scss"></style>
