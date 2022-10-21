<template>
  <div class="home">
    <div v-if="!alreadyInit" class="new-user-prompt">
      <h3>Hello there, looks like you are new here!</h3>
      <button @click="createAccount">Create Account</button>
      <button @click="togglePricing(true)">Show Pricing</button>
      <PricingModule
        tabindex="0"
        @keydown.esc="togglePricing(false)"
        v-if="showPricing"
        v-on:closePricing="togglePricing(false)"
      />
    </div>
    <div v-if="alreadyInit" class="content">
      <div class="topper">
        <Breadcrumbs />
        <button class="settings btn">
          <component :is="svg.settings" />
        </button>
      </div>
      <div>
        <div class="folder-top">
          <h2>Available Folders</h2>
          <button class="new-folder-btn" @click="createNewFolder">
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
              <component :is="svg.listMode" />
            </button>
            <button
              class="tilemode btn"
              :class="{ activemode: mode == 'tile' }"
            >
              <component :is="svg.tileMode" />
            </button>
            <button class="sortorder btn" @click="firstToLast = !firstToLast">
              <div class="svg">
                <component :is="svg.sortOrder" />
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

<script lang="ts">
import { IFileMeta } from 'jackal.js'
import { Options, Vue } from 'vue-class-component'
import Breadcrumbs from '@/components/Breadcrumbs.vue'
import Folders from '@/components/Folders.vue'
import Files from '@/components/Files.vue'
import PricingModule from '@/components/PricingModule.vue'

import SettingsSvg from '@/assets/svg/SettingsIcon.vue'
import ListModeSvg from '@/assets/svg/ListIcon.vue'
import TileModeSvg from '@/assets/svg/SquaresIcon.vue'
import SortOrderSvg from '@/assets/svg/SortIcon.vue'

import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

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

@Options({
  components: {
    Breadcrumbs,
    Folders,
    Files,
    PricingModule
  },
  props: {},
  data: () => ({
    activeStore: getStore() as IPseudovuex,
    svg: {
      settings: SettingsSvg,
      listMode: ListModeSvg,
      tileMode: TileModeSvg,
      sortOrder: SortOrderSvg
    },
    dirData: {
      dirChildren: [],
      fileChildren: [],
      whoAmI: ''
    },
    alreadyInit: true,
    showPricing: false,
    firstToLast: true
  }),
  methods: {
    // todo - might need to make this a component?
    // breadSelection (data: any) {
    //   const { index, location } = data
    //   let newPath = ''
    //   location.map((e, i) => {
    //     if (i <= index) {
    //       newPath = `${newPath}/${e}`
    //     } else {
    //       this.updateCurrentFiles([])
    //       this.updateCurrentFolders([])
    //       this.updateActiveDir(newPath)
    //       loadDirContents(newPath)
    //     }
    //   })
    // },
    togglePricing(status: boolean) {
      this.showPricing = status
    }
  },
  computed: {
    childFolders() {
      return this.activeStore.currDir.getChildDirs()
    },
    childFiles() {
      if (!this.activeStore.currDir) throw new Error('No currDir')
      const childfiles = this.activeStore.currDir.getChildFiles()
      console.dir(childfiles)
      const fileArr = Object.values(childfiles) as IFileMeta[]
      const _ = this.firstToLast
        ? fileArr.sort(sortStandard)
        : fileArr.sort(sortReversed)
      return fileArr
    }
  }
})
export default class Home extends Vue {}
</script>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: row;
  overflow-y: auto;
  padding: 0 50px;
}
.home::-webkit-scrollbar {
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
