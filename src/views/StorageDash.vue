<template>
  
    <div v-if="data.activeStorage.value" class="template-container">
      <TopInfoBar v-if="showTopMenu" :activeStore="props.activeStore" :components="topBarElements" />
      <div class="main-container">
        <main>
          <h1>Storage</h1>
          <div v-if="data.initComplete.value" class="content">
            
            <h2>Available Folders</h2>
            <button class="new-folder-btn" @click="props.activeStore.addAndOpenFolder">
              + New Folder
            </button>
            <ul class="tiles folders">
              <li class="box">
                <button type="button">
                  <span class="icon" aria-hidden="true">
                    <component :is="miscSvgList['folder']" />
                  </span>
                  <span class="text">
                    PDF
                  </span>
                 
                </button>
              </li>
              <li class="box">
                <button type="button">
                  <span class="icon" aria-hidden="true">
                    <component :is="miscSvgList['folder']" />
                  </span>
                  <span class="text">
                    Audio
                  </span>
                 
                </button>
              </li>
              <li class="box">
                <button type="button">
                  <span class="icon" aria-hidden="true">
                    <component :is="miscSvgList['folder']" />
                  </span>
                  <span class="text">
                    Other
                  </span>
                 
                </button>
              </li>
              <li class="box">
                <button type="button">
                  <span class="icon" aria-hidden="true">
                    <component :is="miscSvgList['folder']" />
                  </span>
                  <span class="text">
                    How long can these names be?  Like a full sentence?
                  </span>
                 
                </button>
              </li>
              
            </ul>
           
            <!-- <FoldersArea
              :activeStore="props.activeStore"
            /> -->

            <h2>Files</h2>
            <!-- <div class="tiles">
              <button class="listmode btn">
                <component :is="miscSvgList['list']" />
              </button>
              <button class="tilemode btn">
                <component :is="miscSvgList['tile']" />
              </button>
              <button class="sortorder btn" @click="data.firstToLast.value = !data.firstToLast">
                <div class="svg">
                  <component :is="miscSvgList['sort']" />
                </div>
                <span>Name</span>
              </button>
              <button class="select btn">
                <span>Select</span>
              </button>
            </div> -->

            <FilesArea
              :activeStore="props.activeStore"
            />
            
          </div><!-- /.content -->
        </main>
     
          <StorageMenu :activeStore="props.activeStore" />
       
      </div><!-- main-container -->
    </div>
</template>

<script setup lang="ts">
import type { IFileMeta } from 'jackal.js'
import { onBeforeMount, onMounted, ref, Ref } from 'vue'
import FoldersArea from '@/components/Storage/FoldersArea.vue'
import FilesArea from '@/components/Storage/FilesArea.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'

import { miscSvgList } from '@/helpers/globals'

import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'
import StorageMenu from '@/components/Storage/StorageMenu.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}

interface IDataStore {
  initComplete: Ref<boolean>,
  firstToLast: Ref<boolean>,
  activeStorage: Ref<boolean>
}

const data: IDataStore = {
  initComplete: ref(false),
  firstToLast: ref(true),
  activeStorage: ref(false)
}

onBeforeMount(async () => {
  if (!props.activeStore.globalWallet.getStorageInitStatus()) {
    const msg = props.activeStore.globalStorage.makeStorageInitMsg()
    await props.activeStore.globalFileIo.generateInitialDirs(msg, ['Home'])
    props.activeStore.globalWallet.setStorageInitStatus(true)
  } else {
    await props.activeStore.globalFileIo.verifyFoldersExist(['Home'])
  }
  data.initComplete.value = true

  props.activeStore.setCurrDir(
    await props.activeStore.globalFileIo.downloadFile(
      'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
      props.activeStore.globalWallet.getJackalAddress(),
      true
    )
  )

  while (!props.activeStore.currDir) {
    continue
  }
  data.activeStorage.value = true

})
onMounted(() => {
})

function sortStandard(a: IFileMeta, b: IFileMeta) {
  const A = a.name.toLowerCase()
  const B = b.name.toLowerCase()
  if (A < B) {
    return -1
  } else if (A > B) {
    return 1
  } else {
    return 0
  }
}
function sortReversed(a: IFileMeta, b: IFileMeta) {
  return sortStandard(b, a)
}
</script>

<style lang="scss">
.new-folder-btn {
    float: right;
    padding: 1rem;
    position: relative;
    top: -.5rem
}
.tiles.folders li {
    flex:0 0 auto;
    background:none;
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
