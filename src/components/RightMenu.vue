<template>
  <div class="right-menu">
    <div class="contents">
      <div class="wallet">
        <WalletIcon/>
        <p class="grey-text">{{ getName }}</p>
      </div>
      <div class="balances">
        <h3>Wallet Balances</h3>
        <div class="token">
          <img class="token-icon" src="../../public/jkl_token_icon.png" />
          <div class="token-info">
            <p>JKL</p>
            <p class="grey-text">Jackal DAO: 42</p>
          </div>
        </div>
        <div class="token">
          <img class="token-icon" src="../../public/scrt_token_icon.png" />
          <div class="token-info">
            <p>SCRT</p>
            <p class="grey-text">Secret Network: {{ getBalance }}</p>
          </div>
        </div>
      </div>
      <div class="uploads">
        <h3>Upload Files</h3>
        <div class="dropzone">
          <div v-if="!youGood" class="waiting">
            <UploadIcon/>
            <div class="dragndrop">
              <p class="grey-text">Drag and drop files</p>
              <p class="grey-text">or</p>
            </div>
            <div @click="Somethinghere" class="primary-btn">Browse Files</div>
          </div>
          <div v-else-if="youGood" class="ready">
            <div class="queue-list">
              <div v-for="(item, index) in upItems" :key="index" class="file">
                <span>{{ truncate(item.name) }}</span><button><component :is="svg.cancel" :key="index" /></button>
              </div>
            </div>
            <div @click="Somethinghere" class="primary-btn">Encrypt & Upload</div>
          </div>
        </div>
      </div>
      <div class="integrations">
        <h3>Active Integrations</h3>
        <div v-for="(item, index) in intItems" :key="index" class="integration-list">
          <img class="integration-icon" src="../../public/jkl_token_icon.png" />
          <div class="integration-info">
            <p>{{ item.title }}</p>
            <p class="grey-text">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import CancelIcon from '@/assets/svg/CancelIcon.vue'
import UploadIcon from '../assets/svg/UploadIcon.vue'
import { mapGetters, mapState } from 'vuex'

@Options({
  props: {
    jkl: Number,
    scrt: Number
  },
  components: {
    UploadIcon,
    WalletIcon
  },
  data: () => ({
    youGood: false,
    svg: {
      cancel: CancelIcon
    },
    intItems: [
      {
        title: 'Integration Title',
        description: 'Cool description of the integration',
        svg: TaggedIcon
      },
      {
        title: 'Integration Title',
        description: 'Cool description of the integration',
        svg: TaggedIcon
      }
    ],
    upItems: [
      {
        name: 'funny.png'
      },
      {
        name: 'bruh.jpeg'
      },
      {
        name: 'jackal.zip'
      },
      {
        name: 'seed-phrase.txt'
      }
    ]
  }),
  methods: {
    truncate (str: string) {
      return (str.length > 20) ? `${str.substr(0, 20)} ...` : str
    }
  },
  computed: {
    ...mapGetters(['getName', 'getBalance'])
  }
})
export default class HelloWorld extends Vue {}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">
$uploadZoneMargins: 34px;
$uploadZoneListHeightModifier: calc(#{$uploadZoneMargins} * 3);
$uploadZoneSides: calc(#{$uploadZoneMargins} * 2);

h3 {
    font-size: 18px;
}

.grey-text {
  color: #757B87;
}

.right-menu {
  display: flex;
  color: #C0C5CE;
  font-style: normal;
  font-weight: 500;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.right-menu::-webkit-scrollbar {
    display: none;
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
}
.wallet-icon{
  margin-right: 1rem;
  display: flex;
  align-items: center;
}
.balances {
  padding: 1rem 2rem;
}

.token{
  display: flex;
  align-items: center;
}
.token-icon{
  max-width: 30px;
  max-height: 30px;
  margin-right: 1rem;
}
.token-info{
  line-height: 10px;
}
.uploads {
  padding: 1rem 0.5rem;
}
.uploads h3 {
  padding: 0 2rem;
}
.dropzone {
  height: 228px;
  margin: 24px;
  padding: 2rem 0;
  background: #040D21;
  border-radius: 14px;
}
.waiting {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.dragndrop{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  line-height: 0px;
}
.ready {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.primary-btn{
  padding: 1rem 2rem;
  border-radius: 14px;
  border: 1px solid #040D21;
  background-color: #078286;
  font-weight: bold;
}

.primary-btn:hover {
  cursor: pointer;
  background-color: #0B152C;
  border: 1px solid #078286;
}

.queue-list {
  height: calc(100% - #{$uploadZoneListHeightModifier});
  margin: $uploadZoneMargins;
  overflow-y: auto;
}
.file {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
}
.file span{
  overflow-x: hidden;
  font-size: 14px;
  line-height: 30px;
}
.file button {
  border: 0;
  background: none;
  box-shadow: none;
}
.integrations{
  display: flex;
  flex-direction: column;
  padding: 0 2rem;
}
.integration-list{
  display: flex;
  align-items: center;
}
.integration-icon{
    max-width: 50px;
    max-height: 50px;
    margin-right: 1rem;
}
.integration-info{
  line-height: 20px;
}

// .upload-btn {
  //   height: 53px;
//   width: calc(100% - calc(#{$uploadZoneMargins} * 2));
//   border: 0;
//   box-shadow: none;
//   color: #FFFFFF;
//   background: #078286;
//   border-radius: 14px;
//   margin-left: $uploadZoneMargins;
//   margin-right: $uploadZoneMargins;
//   margin-bottom: $uploadZoneMargins;
// }
</style>
