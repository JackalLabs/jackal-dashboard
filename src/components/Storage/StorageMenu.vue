<template>
  <div class="right-menu">
    <div class="contents">
      <div id="app-wallet" class="wallet">
        <WalletIcon @click="settings.showMenu = !settings.showMenu" />
        <p class="grey-text">{{ activeStore.primaryRns }}</p>
      </div>
      <div v-if="settings.showMenu" class="settings-menu">
        <span>Preferred RNS</span>

        <select v-model="settings.rns">
          <option>{{ activeStore.primaryRns }}</option>
          <option v-for="(rns, index) in allOwnedRns" :key="index"> {{ rns.name }}</option>
        </select>
        <span>Preferred Provider</span>
        <input v-model="settings.provider">
        <button @click="saveSettings">Save</button>
      </div>
      <div class="balances">
        <h3>Wallet Balances</h3>
        <div class="token">
          <img class="token-icon" src="../../assets/tokens/jkl_token_icon.png" />
          <div class="token-info">
            <p>Jackal</p>
            <p class="grey-text">{{ jklBalance }} JKL</p>
          </div>
        </div>
<!--        <div class="token">-->
<!--          <img class="token-icon" src="../../public/scrt_token_icon.png" />-->
<!--          <div class="token-info">-->
<!--            <p>Secret Network</p>-->
<!--            <p class="grey-text">{{ getBalance }} SCRT</p>-->
<!--          </div>-->
<!--        </div>-->
      </div>
      <div v-if="isHome" class="uploads">
        <h3>Upload Files</h3>
        <div class="dropzone" :class="dragging && 'active'" @dragover="dragover" @dragleave="dragleave" @drop="doDrop">
          <div v-if="!queueBlocklist.length" class="waiting" :class="dragging && 'active'">
            <UploadIcon/>
            <div class="dragndrop">
              <p class="grey-text">Drag and drop files</p>
              <p class="grey-text">or</p>
            </div>
            <input id="fileUpload" multiple @change="addSingles" type="file" ref="singleFile" hidden>
            <button @click="triggerPicker" class="primary-btn">Browse Files</button>
          </div>
          <div v-else-if="getQueue.length" class="ready">
            <img v-if="uploadingInProgress && getCurrMode === 'dark'" class="loading-animation" src="../../assets/images/jackal_loader_light.gif" />
            <img v-if="uploadingInProgress && getCurrMode === 'light'" class="loading-animation" src="../../assets/images/jackal_loader_dark.gif" />
            <div v-else-if="!uploadingInProgress" class="queue-list">
              <div v-for="(name, index) in queueBlocklist" :key="index" class="file" >
                <span>{{ doTruncate(name) }}</span><span>test</span>
                <button @click="stripFromQueue" :id="name"><component :is="svg.cancel" :key="index" /></button>
              </div>
            </div>
            <button v-bind:disabled="uploadingInProgress" @click="betterProcessUploads" class="primary-btn">{{uploadingInProgress ? "Uploading..." : "Encrypt & Upload" }}</button>
          </div>
        </div>
      </div>
<!--      <div class="integrations">-->
<!--        <h3>Active Integrations</h3>-->
<!--        <div v-for="(item, index) in intItems" :key="index" class="integration-list">-->
<!--          <img class="integration-icon" src="../../public/jkl_token_icon.png" />-->
<!--          <div class="integration-info">-->
<!--            <p>{{ item.title }}</p>-->
<!--            <p class="grey-text">{{ item.description }}</p>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
    </div>
  </div>
</template>

<script lang="ts">
import IRnsItem from '@/interfaces/IRnsItem'
import { Options, Vue } from 'vue-class-component'
import { IFileUploadHandler, FileUploadHandler, TFileOrFFile, IFileMeta } from 'jackal.js'

import WalletIcon from '@/assets/svg/WalletIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import CancelIcon from '@/assets/svg/CancelIcon.vue'
import UploadIcon from '@/assets/svg/UploadIcon.vue'

import { truncate } from '@/helpers/util'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { useRoute } from 'vue-router'

@Options({
  props: {},
  components: {
    UploadIcon,
    WalletIcon
  },
  data: () => ({
    activeStore: getStore() as IPseudovuex,
    uploadingInProgress: false,
    dragging: false,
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
    svg: {
      cancel: CancelIcon
    },
    jklBalance: '0',
    settings: {
      showMenu: false,
      rns: '',
      provider: ''
    }
  }),
  methods: {
    saveSettings () {
      if (this.settings.rns) {
        this.activeStore.primaryRns = this.settings.rns
      }
      if (this.settings.provider) {
        this.activeStore.globalFileIo.forceProvider({ ip: this.settings.provider })
      }
      this.settings.showMenu = false
    },
    async getJKLBalance () {
      return await this.activeStore.getJackalBalance()
    },
    dragover (e: any) {
      e.preventDefault()
      this.dragging = true
    },
    dragleave (e: any) {
      e.preventDefault()
      this.dragging = false
    },
    async doDrop (e: DragEvent) {
      e.preventDefault()
      // for .dropzone styling
      this.dragging = false

      const preQueue: File[] = []

      if (e.dataTransfer?.items?.length) {
        const { items } = e.dataTransfer
        preQueue.push(
          ...[...items].filter(file => file.kind === 'file' && !this.queueBlocklist.includes(file.getAsFile()?.name))
            .map(item => item.getAsFile() as File)
        )
      } else if (e.dataTransfer?.files?.length) {
        const { files } = e.dataTransfer
        preQueue.push(
          ...[...files].filter(file => !this.queueBlocklist.includes(file.name))
        )
      } else {
        console.warn('is something wrong in doDrop ???')
      }

      const preppedQueue: TFileOrFFile[] = await Promise.all(
        preQueue.map(async (file) => {
          return await FileUploadHandler.trackFile(file, this.activeStore.getFileParent()) as IFileUploadHandler
        }))
      console.dir(preppedQueue)
      this.activeStore.addToQueue(preppedQueue)
    },
    triggerPicker () {
      this.$refs.singleFile.click()
    },
    addSingles (e: any) {
      const { files } = e.target
      const toDrop = {
        dataTransfer: {
          items: null,
          files: null
        },
        preventDefault: () => { console.log('Add Single') }
      }
      if (files[0].kind === 'file') {
        toDrop.dataTransfer.items = files
      } else {
        toDrop.dataTransfer.files = files
      }
      this.doDrop(toDrop)
    },
    stripFromQueue (e: any) {
      this.activeStore.removeFromQueue(e.currentTarget.getName())
    },
    async betterProcessUploads () {
      this.uploadingInProgress = true
      this.activeStore.updateLoadingStatus(true)

      if (!this.activeStore.uploadQueue.length) {
        return false
      }

      const metas = this.activeStore.uploadQueue.map((handler: IFileUploadHandler) => handler.getMeta())
      const prevChildren = { ...this.activeStore.currDir.getChildFiles() }
      this.activeStore.addChildFiles(metas)
      this.activeStore.uploadQueue.push(this.activeStore.currDir)
      await this.activeStore.globalFileIo.uploadFiles(
        this.activeStore.uploadQueue,
        this.activeStore.globalWallet.getJackalAddress(),
        prevChildren
      )
      // this.activeStore.addChildFiles(metas)
      this.activeStore.resetQueue()

      this.jklBalance = await this.activeStore.getJackalBalance()
      this.uploadingInProgress = false
      this.activeStore.updateLoadingStatus(false)
      this.triggerNotification('Upload Completed')
    },
    doTruncate (str: string) {
      return truncate(str)
    },
    triggerNotification (message: string, error: boolean) {
      this.$emit('notification', {
        message,
        error
      })
    }
  },
  computed: {
    queueBlocklist () {
      const tmp = this.activeStore.uploadQueue.map((meta: IFileUploadHandler) => meta.getWhoAmI())
      console.dir(tmp)
      return tmp
    },
    getQueue () {
      return this.activeStore.uploadQueue
    },
    isHome () {
      return useRoute().name === 'Storage.vue'
    },
    async allOwnedRns () {
      return (await this.activeStore.globalRns.findExistingNames()).filter((rns: IRnsItem) => rns.name !== this.activeStore.primaryRns)
    },
    getCurrMode () {
      return document.documentElement.getAttribute('curr-mode')
    }
  },
  async mounted () {
    this.jklBalance = await this.activeStore.getJackalBalance()
  }
})
export default class RightMenu extends Vue {}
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
  padding-top: 12px;
  width: 352px;
  max-width: 352px;
  min-width: 352px;
}

.right-menu::-webkit-scrollbar {
    display: none;
}

.contents {
  display: flex;
  margin: 0 0px;
  margin-top: 20px;
  width: 100%;
  flex-direction: column;
  padding: 0px;
  padding-right: 24px;
  gap: 33px;
}
.contents > * {
  background: #0B152C;
  border-radius: 24px;
}
.wallet {
  // background: #040D21;
  // border: 2px solid #19202E; both in App.vue for lightmode toggle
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

.settings-menu {
  display: flex;
  flex-direction: column;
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
  height: 250px;
  margin: 24px;
  padding: 1rem 0;
  // background: #040D21; in App.vue for lightmode toggle
  border-radius: 14px;
}
.dropzone.active{
  border: 1px dashed #078286;
}
.waiting {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  filter: blur(0px);
  transition: ease-in-out 0.1s;
}
.waiting.active{
  filter: blur(5px);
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
  // border: 1px solid #040D21; in app.vue
  background-color: #078286;
  color: #FFFFFF;
  font-weight: bold;
}

.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}

.queue-list {
  height: calc(100% - #{$uploadZoneListHeightModifier});
  max-width: 80%;
  margin: 0;
  overflow-y: auto;
  padding-right: 12px;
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
.loading-animation{
  margin-left: 17%;
  margin-bottom: 10%;
  opacity: 85%;
  max-width: 70%;
}
</style>
