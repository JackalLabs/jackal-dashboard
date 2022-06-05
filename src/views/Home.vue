<template>
  <div class="home">
    <div class="gutter"></div>
    <div class="content">
      <div class="topper">
        <Breadcrumbs :location="location"/>
        <button class="settings btn">
          <component :is="svg.settings" />
        </button>
      </div>
      <div>
        <h2>Available Folders</h2>
        <Folders :dirs="directories" :mode="mode"/>
      </div>
      <div>
        <div class="filebar">
          <h2>Files</h2>
          <div class="options">
            <button class="listmode btn" :class="{activemode: mode == 'list'}">
              <component :is="svg.listMode" />
            </button>
            <button class="tilemode btn" :class="{activemode: mode == 'tile'}">
              <component :is="svg.tileMode" />
            </button>
            <button class="sortorder btn">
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
        <Files :files="files" :mode="mode"/>
      </div>
    </div>
    <div class="gutter"></div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import Breadcrumbs from '@/components/Breadcrumbs'
import Folders from '@/components/Folders'
import Files from '@/components/Files'
import SettingsSvg from '@/assets/svg/SettingsIcon'
import ListModeSvg from '@/assets/svg/ListIcon'
import TileModeSvg from '@/assets/svg/SquaresIcon'
import SortOrderSvg from '@/assets/svg/SortIcon'

@Options({
  components: {
    Breadcrumbs,
    Folders,
    Files
  },
  props: {},
  data: () => ({
    svg: {
      settings: SettingsSvg,
      listMode: ListModeSvg,
      tileMode: TileModeSvg,
      sortOrder: SortOrderSvg
    },
    mode: 'list',
    location: 'home/www/myLoc',
    directories: [
      {
        name: 'a',
        path: 'home/a'
      },
      {
        name: 'b',
        path: 'home/b'
      },
      {
        name: 'c',
        path: 'home/c'
      },
      {
        name: 'd',
        path: 'home/d'
      }
    ],
    files: [
      {
        name: 'first',
        type: 'txt',
        size: '0.4'
      },
      {
        name: 'second',
        type: 'pdf',
        size: '42'
      },
      {
        name: 'third',
        type: 'pdf',
        size: '42'
      },
      {
        name: 'fourth',
        type: 'txt',
        size: '69'
      },
      {
        name: 'fifth',
        type: 'pdf',
        size: '9'
      }
    ]
  })
})
export default class Home extends Vue {}
</script>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: row;
  overflow-y: auto;
}
.home::-webkit-scrollbar {
    display: none;
}
h2 {
  margin-bottom: 10px;
}
.gutter {
  width: 132px;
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
.settings {
  height: 53px;
  width: 60px;
  margin-left: 30px;
  background: #0B152C;
  border-radius: 14px;
  align-items: center;
}
.settings component {
  height: 23.5px;
  width: 21px;
  background: #757B87;
}
.listmode {
  height: 46px;
  width: 46px;
}
.listmode component {
  height: 10px;
  width: 12px;
  background: #C0C5CE;
}
.tilemode {
  height: 46px;
  width: 46px;
}
.tilemode component {
  height: 10px;
  width: 10px;
  background: #C0C5CE;
}
.sortorder {
  height: 46px;
  width: fit-content;
  color: #C0C5CE;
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
  color: #C0C5CE;
}
//End Buttons

.activemode svg path {
  fill: #08B4B2;
}
</style>
