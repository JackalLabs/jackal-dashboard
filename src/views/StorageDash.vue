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
            <ul class="tiles">
              <li class="box"><button type="button"><component :is="miscSvgList['folder']" />PDF</button></li>
              <li class="box"><button type="button"><component :is="miscSvgList['folder']" />Img</button></li>
              <li class="box"><button type="button"><component :is="miscSvgList['folder']" />Other</button></li>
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
        <aside>
          <StorageMenu :activeStore="props.activeStore" />
        </aside>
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
  topBarElements: string[],
  initComplete: Ref<boolean>,
  firstToLast: Ref<boolean>,
  activeStorage: Ref<boolean>
}

const data: IDataStore = {
  topBarElements: [
    'breadcrumbs'
  ],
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

  if (!props.activeStore.currDir) {
    props.activeStore.setCurrDir(
      await props.activeStore.globalFileIo.downloadFile(
        'a6fe67f38bb9e28e6ff9781ed77b529f602faa9c1a1a9c6166822096d9ba8253',
        props.activeStore.globalWallet.getJackalAddress(),
        true
      )
    )
  }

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
.new-folder-btn {float:right; padding:1rem; position:relative; top:-.5rem}
.tiles li {text-align:center;}

// .files, .files * {color:inherit;}
// .app-container h2 {line-height: 2;}
// button {background:none;border:none}
// .new-folder-btn {padding:1rem;}
// .storage {
//   display: flex;
//   flex-direction: row;
//   overflow-y: auto;
//   padding: 0 50px;
// }
// .storage::-webkit-scrollbar {
//   display: none;
// }
// h2 {
//   margin-bottom: 10px;
// }
// h3 {
//   width: fit-content;
//   margin: 3rem auto;
// }
// .content {
//   width: 100%;
//   display: flex;
//   flex-direction: column;
//   padding: 0px;
//   gap: 24px;
// }
// .topper {
//   width: 100%;
//   margin-top: 36px;
//   display: flex;
//   flex-direction: row;
// }
// .filebar {
//   display: flex;
//   justify-content: space-between;
//   flex-direction: row;
// }
// .options {
//   display: flex;
//   flex-direction: row;
//   align-items: center;
//   justify-content: space-around;
//   gap: 10px;
// }
// //Buttons
// .btn {
//   border: 0;
//   box-shadow: none;
//   background: none;
//   display: flex;
//   justify-content: center;
//   align-content: center;
//   align-items: center;
//   font-size: large;
// }
// .settings-btn {
//   height: 53px;
//   width: 60px;
//   margin-left: 30px;
//   // background: #0B152C;
//   border-radius: 14px;

//   box-shadow: none;
//   display: flex;
//   justify-content: center;
//   align-content: center;
//   align-items: center;
//   font-size: large;
// }
// .settings component {
//   height: 23.5px;
//   width: 21px;
//   background: #757b87;
// }
// .folder-top {
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   margin-bottom: 1rem;
// }
// .new-folder-btn {
//   color: #c0c5ce;
//   background: none;
//   border: none;
// }
// .listmode {
//   height: 46px;
//   width: 46px;
// }
// .listmode component {
//   height: 10px;
//   width: 12px;
//   background: #c0c5ce;
// }
// .tilemode {
//   height: 46px;
//   width: 46px;
// }
// .tilemode component {
//   height: 10px;
//   width: 10px;
//   background: #c0c5ce;
// }
// .sortorder {
//   height: 46px;
//   width: fit-content;
//   color: #c0c5ce;
// }
// $SVGSize: 20px;

// .sortorder > .svg {
//   margin-right: 5px;
//   width: $SVGSize;
//   height: $SVGSize;
// }

// .btn > svg {
//   width: $SVGSize;
//   height: $SVGSize;
// }

// .svg > svg {
//   width: 100%;
//   height: 100%;
// }

// .select {
//   height: 46px;
//   width: fit-content;
//   color: #c0c5ce;
// }
// //End Buttons

// .activemode svg path {
//   fill: #08b4b2;
// }
</style>
