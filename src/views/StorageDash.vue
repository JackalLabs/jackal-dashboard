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
          <div class="main-container">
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
              <StorageMenu :activeStore="props.activeStore" />
              <DownloadMenu v-if="downloadCount > 0" :activeStore="props.activeStore" />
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

import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'
import StorageMenu from '@/components/Storage/StorageMenu.vue'
import router from '@/router'
import { downloadProgress } from '@/pseudovuex/siblingLinks'
import DownloadMenu from '@/components/Storage/DownloadMenu.vue'
import { isOfflineDirectSigner } from '@cosmjs/proto-signing'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[],
  initComplete: Ref<boolean>,
  firstToLast: Ref<boolean>,
  hasActiveStorage: Ref<boolean>,
  bootDone: Ref<boolean>,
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
  isLedger: ref(false)
}

const downloadCount = computed(() => Object.keys(downloadProgress.value).length)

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
</style>
