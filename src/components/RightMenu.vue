<template>
  <div class="right-menu">
    <div class="contents">
      <div class="wallet">
        <WalletIcon/>
        <p>secret1y0maMa15...fAtafb01</p>
      </div>
      <div class="balances">
        <div class="label"><span>Wallet Balances</span></div>
        <div class="jkl">JKL: {{ jkl }}</div>
        <div class="scrt">SCRT: {{ scrt }}</div>
      </div>
      <div class="uploads">
        <div class="label"><span>Upload Files</span></div>
        <div class="dropzone">
          <div v-if="blah" class="waiting">
            <UploadSvg />
            <span>Drag and drop files</span>
            <span>or</span>
            <button class="browse">Browse Files</button>
          </div>
          <div v-else-if="blah2" class="ready">
            <div class="list">
              <div v-for="(item, index) in upItems" :key="index" class="file">
                <span>{{ truncate(item.name) }}</span><button><component :is="svg.cancel" :key="index"></component></button>
              </div>
            </div>
            <button class="upload">Encrypt & Upload</button>
          </div>
        </div>
      </div>
      <div class="integrations">
        <div class="label"><span>Active Integrations</span></div>
        <div v-for="(item, index) in intItems" :key="index" class="tile">
          <div class="svg">
            <component :is="item.svg" :key="index"></component>
          </div>
          <span>{{ item.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import UploadSvg from '@/assets/svg/Upload.vue'
import CancelSvg from '@/assets/svg/Cancel.vue'

@Options({
  props: {
    jkl: Number,
    scrt: Number
  },
  components: {
    UploadSvg,
    WalletIcon
  },
  data: () => ({
    blah2: true,
    svg: {
      cancel: CancelSvg
    },
    intItems: [
      {
        label: 'Title 1',
        svg: TaggedIcon
      },
      {
        label: 'Title 2',
        svg: TaggedIcon
      }
    ],
    upItems: [
      {
        name: 'first'
      },
      {
        name: 'second'
      }
    ]
  }),
  methods: {
    truncate (str: string) {
      return (str.length > 20) ? `${str.substr(0, 20)} ...` : str
    }
  }
})
export default class HelloWorld extends Vue {}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
$uploadZoneMargins: 34px;
$uploadZoneListHeightModifier: calc(#{$uploadZoneMargins} * 3);
$uploadZoneSides: calc(#{$uploadZoneMargins} * 2);

.right-menu {
  display: flex;
  color: #C0C5CE;
  font-style: normal;
  font-weight: 500;
}

.contents {
  display: flex;
  margin: 0 24px;
  margin-top: 20px;
  width: 100%;
  flex-direction: column;
  padding: 0px;
  gap: 33px;
}
.contents > * {
  // width: 100%;
  background: #0B152C;
  border-radius: 24px;
}
.wallet {
  background: #040D21;
  border: 2px solid #19202E;
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 1rem;
  color: #757B87;
}
.wallet-icon{
  margin-right: 1rem;
}
.balances {}
.uploads.label {
  margin-top: 18px;
  margin-left: 34px;
}
.dropzone {
  height: 278px;
  margin: 24px;
  background: #040D21;
  border-radius: 14px;
}
.waiting {
  display: flex;
  height: 100%;
  width: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 25px;
}
.ready {
  height: 100%;
  //display: flex;
  //flex-direction: column;
}
.list {
  height: calc(100% - #{$uploadZoneListHeightModifier});
  margin: $uploadZoneMargins;
  overflow: auto;
}
.file {
  display: flex;
  justify-content: space-between;
  //align-items: ;

}
.file button {
  border: 0;
  background: none;
  box-shadow: none;
}
.upload {
  height: 53px;
  width: calc(100% - calc(#{$uploadZoneMargins} * 2));
  border: 0;
  box-shadow: none;
  color: #FFFFFF;
  background: #078286;
  border-radius: 14px;
  margin-left: $uploadZoneMargins;
  margin-right: $uploadZoneMargins;
  margin-bottom: $uploadZoneMargins;
}
</style>
