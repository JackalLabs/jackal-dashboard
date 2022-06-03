<template>
  <div class="home">
    <div class="gutter"></div>
    <div class="content">
      <div class="topper">
        <Breadcrumbs :location="location"/>
        <button class="settings">
          <component :is="svg.settings" />
        </button>
      </div>
      <div class="folders">
        <h2>Available Folders</h2>
        <Folders :dirs="directories" :mode="mode"/>
      </div>
      <div class="files">
        <h2>Available Files</h2>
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
import SettingsSvg from '@/assets/svg/Blank'

@Options({
  components: {
    Breadcrumbs,
    Folders,
    Files
  },
  props: {},
  data: () => ({
    svg: {
      settings: SettingsSvg
    },
    mode: 'list',
    location: 'home/www/myLoc',
    directories: [
      'a',
      'b'
    ],
    files: [
      'f1',
      'f2'
    ]
  })
})
export default class Home extends Vue {}
</script>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: row;
}
.gutter {
  width: 34px;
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
.settings {
  height: 53px;
  width: 60px;
  margin-left: 30px;
  border: 0;
  box-shadow: none;
  background: #0B152C;
  border-radius: 24px;
}
.settings component {
  height: 23.5px;
  width: 21px;
  background: #757B87;
}
h2 {
  margin-bottom: 10px;
}
</style>
