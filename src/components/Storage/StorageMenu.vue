<template>
  <div class="box upload">
    <div
      v-if="!props.queueList.length"
      :class="data.dragging.value && 'active'"
      class="waiting"
    >
      <h2>Upload Files</h2>
      <div class="dragndrop">
        <UploadIcon />
        <p class="grey-text">Drag and drop files</p>
      </div>
      <p class="grey-text">or</p>
      <input
        id="fileUpload"
        ref="singleFile"
        hidden
        multiple
        type="file"
        @change="addSingles"
      />
      <button class="primary-btn" @click="triggerPicker">Browse Files</button>
    </div>

    <div v-else class="ready">
      <h2>Upload Files</h2>
      <ul class="file-list">
        <li v-for="(name, index) in props.queueList" :key="index" class="file">
          <span class="file-name">{{ truncate(name) }}</span>
          <span aria-hidden="true" class="seperator"> | </span>
          <span class="button">
            <button :id="name" class="remove" @click="stripFromQueue">
              <component :is="miscSvgList['cancel']" :key="index" />
            </button>
          </span>
        </li>
      </ul>
      <button
        :disabled="data.uploadingInProgress.value"
        class="primary-btn"
        @click="processUploads"
      >
        {{
          data.uploadingInProgress.value ? 'Uploading...' : 'Encrypt & Upload'
        }}
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  import { miscSvgList } from '@/helpers/globals'
  import { truncate } from '@/helpers/util'
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
  import UploadIcon from '@/assets/svg/UploadIcon.vue'
  import type { IStaggeredTracker, IUploadList } from '@jackallabs/jackal.js'

  const props = defineProps<{
    activeStore: IPseudovuex
    processQueuePrep: any
    queueList: string[]
  }>()

  interface IDataStore {
    uploadingInProgress: Ref<boolean>
    dragging: Ref<boolean>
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

  function triggerPicker() {
    singleFile.value?.click()
  }

  async function addSingles(e: any) {
    const { files } = e.target
    const dataTransfer = {
      items: files,
      files: files
    }
    await props.processQueuePrep(dataTransfer as DataTransfer)
  }

  function stripFromQueue(e: any) {
    props.activeStore.removeFromQueue(e.currentTarget.id)
  }

  async function processUploads() {
    if (!props.activeStore.globalFileIo) {
      throw new Error('Wallet must be connected first!')
    }
    if (!props.queueList.length) {
      return false
    }
    if (!props.activeStore.currDir) {
      throw new Error('No CurrDir')
    }
    triggerLoadingEvent('Uploading Files To Network')
    data.uploadingInProgress.value = true

    const existingChildren = props.activeStore.currDir.getChildFiles() || {}
    const uploadList: IUploadList = {}
    await Promise.all(
      props.queueList.map(async (fileName) => {
        uploadList[fileName] = {
          data: null,
          exists: !!existingChildren[fileName],
          handler: props.activeStore.uploadQueue[fileName],
          key: fileName,
          uploadable: await props.activeStore.uploadQueue[
            fileName
          ].getForUpload()
        }
      })
    )
    await props.activeStore.globalFileIo
      .staggeredUploadFiles(
        uploadList,
        props.activeStore.currDir,
        data.tracker.value
      )
      .catch((err) => {
        console.error(err)
        triggerLoadingEvent()
        triggerAlertsEvent('Upload Failed', true)
        alert(err)
      })

    props.activeStore.resetQueue()
    data.jklBalance.value = await props.activeStore.getJackalBalance()
    data.uploadingInProgress.value = false
    triggerLoadingEvent()
    triggerAlertsEvent('Upload Completed', false)
  }
</script>

<style lang="scss"></style>
