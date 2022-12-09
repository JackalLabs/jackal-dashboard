<template>
  <div class="storage">
    <div class="topbar">
      <TopInfoBar :activeStore="props.activeStore" :components="['breadcrumbs']" />
    </div>
    <div class="app-content-heading">
      <h1>
        [Storage]
      </h1>
    </div><!-- /.app-content-heading -->
    <div v-if="alreadyInit" class="content">
      <div>
        <div class="folder-top">
          <h2>Available Folders</h2>
          <button class="new-folder-btn" @click="createFolder">
            + New Folder
          </button>
        </div>
        <Folders :dirs="childFolders" :mode="mode" />
      </div>
      <div>
        <div class="filebar">
          <h2>Files</h2>
          <div class="options">
            <button
              class="listmode btn"
              :class="{ activemode: mode == 'list' }"
            >
              <component :is="miscSvgList['list']" />
            </button>
            <button
              class="tilemode btn"
              :class="{ activemode: mode == 'tile' }"
            >
              <component :is="miscSvgList['tile']" />
            </button>
            <button class="sortorder btn" @click="firstToLast = !firstToLast">
              <div class="svg">
                <component :is="miscSvgList['sort']" />
              </div>
              <span>Name</span>
            </button>
            <button class="select btn">
              <span>Select</span>
            </button>
          </div>
        </div>
        <Files :files="childFiles" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FolderHandler, IFileMeta } from 'jackal.js'
import { onBeforeMount, onMounted, ref, Ref } from 'vue'
import Folders from '@/components/Storage/Folders.vue'
import Files from '@/components/Storage/Files.vue'

import { miscSvgList } from '@/helpers/globals'

import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'

const props = defineProps<{ activeStore: IPseudovuex }>()

onMounted(() => {
  if (!props.activeStore.globalWallet.fileTreeInitComplete) {
    const msg = props.activeStore.globalStorage.createStorageInitMsg()
    props.activeStore.globalFileIo.generateInitialDirs(msg, ['Home'])
  }
})

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}

interface IDataStore {
  alreadyInit: Ref<boolean>,
  firstToLast: Ref<boolean>
}

const data: IDataStore = {
  alreadyInit: ref(true),
  firstToLast: ref(true)
}



onBeforeMount(() => {

})
async function createFolder (name: string) {
  await props.activeStore.addAndOpenFolder(name)
}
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

<style scoped lang="scss">
.storage {
  display: flex;
  flex-direction: row;
  overflow-y: auto;
  padding: 0 50px;
}
.storage::-webkit-scrollbar {
  display: none;
}
h2 {
  margin-bottom: 10px;
}
h3 {
  width: fit-content;
  margin: 3rem auto;
}
.content {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 0px;
  gap: 24px;
}
.topper {
  width: 100%;
  margin-top: 36px;
  display: flex;
  flex-direction: row;
}
.filebar {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
}
.options {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  gap: 10px;
}
//Buttons
.btn {
  border: 0;
  box-shadow: none;
  background: none;
  display: flex;
  justify-content: center;
  align-content: center;
  align-items: center;
  font-size: large;
}
.settings-btn {
  height: 53px;
  width: 60px;
  margin-left: 30px;
  // background: #0B152C;
  border-radius: 14px;

  box-shadow: none;
  display: flex;
  justify-content: center;
  align-content: center;
  align-items: center;
  font-size: large;
}
.settings component {
  height: 23.5px;
  width: 21px;
  background: #757b87;
}
.folder-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}
.new-folder-btn {
  color: #c0c5ce;
  background: none;
  border: none;
}
.listmode {
  height: 46px;
  width: 46px;
}
.listmode component {
  height: 10px;
  width: 12px;
  background: #c0c5ce;
}
.tilemode {
  height: 46px;
  width: 46px;
}
.tilemode component {
  height: 10px;
  width: 10px;
  background: #c0c5ce;
}
.sortorder {
  height: 46px;
  width: fit-content;
  color: #c0c5ce;
}
$SVGSize: 20px;

.sortorder > .svg {
  margin-right: 5px;
  width: $SVGSize;
  height: $SVGSize;
}

.btn > svg {
  width: $SVGSize;
  height: $SVGSize;
}

.svg > svg {
  width: 100%;
  height: 100%;
}

.select {
  height: 46px;
  width: fit-content;
  color: #c0c5ce;
}
//End Buttons

.activemode svg path {
  fill: #08b4b2;
}
</style>
