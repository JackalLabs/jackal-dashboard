<template>
  <div class="right-menu">
    <div class="contents">
      <div id="app-wallet" class="wallet">
        <WalletIcon/>
        <p class="grey-text">{{ getName }}</p>
      </div>
      <div class="balances">
        <h3>Wallet Balances</h3>
        <div class="token">
          <img class="token-icon" src="../../public/jkl_token_icon.png" />
          <div class="token-info">
            <p>Jackal</p>
            <p class="grey-text">{{ getJKLBalance }} JKL</p>
          </div>
        </div>
        <div class="token">
          <img class="token-icon" src="../../public/scrt_token_icon.png" />
          <div class="token-info">
            <p>Secret Network</p>
            <p class="grey-text">{{ getBalance }} SCRT</p>
          </div>
        </div>
      </div>
      <div class="uploads">
        <h3>Upload Files</h3>
        <div class="dropzone" :class="dragging && 'active'" @dragover="dragover" @dragleave="dragleave" @drop="doDrop">
          <div v-if="!getQueue.length" class="waiting" :class="dragging && 'active'">
            <UploadIcon/>
            <div class="dragndrop">
              <p class="grey-text">Drag and drop files</p>
              <p class="grey-text">or</p>
            </div>
            <input id="fileUpload" multiple @change="addSingles" type="file" ref="singleFile" hidden>
            <button @click="triggerPicker" class="primary-btn">Browse Files</button>
          </div>
          <div v-else-if="getQueue.length" class="ready">
            <img v-if="uploadingInProgress && document.documentElement.getAttribute('curr-mode') === 'dark'" class="loading-animation" src="../../public/jackal_loader_light.gif" />
            <img v-if="uploadingInProgress && document.documentElement.getAttribute('curr-mode') === 'light'" class="loading-animation" src="../../public/jackal_loader_dark.gif" />
            <div v-else-if="!uploadingInProgress" class="queue-list">
              <div v-for="(item, index) in getQueue" :key="index" class="file" >
                <span>{{ doTruncate(item.name) }}</span>
                <button @click="removeFromQueue" :id="item.name"><component :is="svg.cancel" :key="index" /></button>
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
import { Options, Vue } from 'vue-class-component'
import { mapGetters, mapMutations } from 'vuex'

import WalletIcon from '@/assets/svg/WalletIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import CancelIcon from '@/assets/svg/CancelIcon.vue'
import UploadIcon from '../assets/svg/UploadIcon.vue'

import { truncate, singleUpload, loadDirContents } from '@/helpers/util'
import { updateBalance } from '@/helpers/money'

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
    }
  }),
  methods: {
    ...mapMutations([
      'updateCurrentFiles',
      'updateCurrentFolders',
      'updateQueue',
      'updateLoadingStatus'
    ]),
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

      const preQueue: any[] = []
      if (e.dataTransfer?.items) {
        preQueue.push(...[...e.dataTransfer.items]
          .filter(file => file.kind === 'file')
          .filter(file => !this.queueBlocklist.includes(file.getAsFile()?.name))
          .map(file => ({
            file: file.getAsFile(),
            name: file.getAsFile()?.name,
            size: file.getAsFile()?.size,
            type: file.getAsFile()?.type,
            status: 'Queued'
          })))
      } else if (e.dataTransfer?.files) {
        const files = e.dataTransfer?.files || []
        preQueue.push(...[...files]
          .filter(file => !this.queueBlocklist.includes(file.name))
          .map(file => ({
            file: file,
            name: file.name,
            size: file.size,
            type: file.type,
            status: 'Queued'
          })))
      } else {
        console.log('something is wrong in doDrop ???')
        // do nothing
      }

      // Add more files in queue instead of replacing
      const newQueue = this.getQueue
      if (preQueue) {
        preQueue.map(e => {
          newQueue.push(e)
        })
      }
      this.updateQueue(newQueue)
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
    removeFromQueue (e: any) {
      const fileToRemove = e.currentTarget.id
      const filter = this.getQueue.filter((e: any) => e.name !== fileToRemove)
      this.updateQueue(filter)
    },
    async betterProcessUploads () {
      this.uploadingInProgress = true
      this.updateLoadingStatus(true)

      if (!this.getQueue.length) {
        return false
      }
      const scrtData = {
        contents_list: [] as string[],
        path_list: [] as string[]
      }
      const sessionContract = this.getJackalContract
      // const fosterKids = this.getCurrentFiles.map((file: any) => file.path)
      const fosterKids = this.getCurrentFiles.map((file: any) => file)

      for (let i = 0; i < this.getQueue.length; i++) {
        const curr = this.getQueue[i]
        if (curr.status !== 'Encrypted') {
          console.log('Encrypting...')
          const uploadResult = await singleUpload(curr.file, false)
          const storagePath = `${this.getAddress}${this.getActiveDir}/${uploadResult!.meta}`

          scrtData.contents_list.push(uploadResult!.contents)
          scrtData.path_list.push(storagePath)

          // Check if file with the same name already exist
          const currentFileName = curr.name
          let nameExist = false

          fosterKids.map((e: any) => {
            if (currentFileName === e.name) {
              nameExist = true
            }
          })

          const newKid = {
            name: curr.name,
            size: curr.size,
            type: curr.type,
            path: storagePath
          }

          if (!nameExist) {
            fosterKids.push(newKid)
          }
        } else {
          console.log('Already Encrypted')
        }
      }

      if (scrtData.path_list.length) {
        const dir = this.getCurrentDir
        dir.fileChildren = [...fosterKids]

        // saveDir here
        const { whoAmI } = dir
        const tmpFile = new File([JSON.stringify(dir)], whoAmI)
        const uploadResult = await singleUpload(tmpFile, true)
        scrtData.contents_list.push(uploadResult!.contents)
        scrtData.path_list.push(whoAmI)

        try {
          const contractTxResponse = await sessionContract.create_multi(scrtData)
          console.log('here: ', contractTxResponse)
          this.triggerNotification('Upload Completed')
        } catch (error: any) {
          this.triggerNotification(error.cause, true)
        }

        // Update current files to an empty array to make it looks like the page refreshes
        await this.updateCurrentFiles([])
        // This will update CurrentFiles, CurrentFolders, and CurrentDir at the end of proccessUploads
        loadDirContents(this.getActiveDir)
      }

      updateBalance(this.getAddress)
      this.updateQueue([])
      this.uploadingInProgress = false
      this.updateLoadingStatus(false)
    },
    // afterContractSave (pkey: string) {
    //   const data = new FormData()
    //   data.append('pkey', pkey)
    //   fetch(`https://${this.getNodeUrl}/finish_upload`, {
    //     method: 'POST',
    //     body: data
    //   })
    //     .then(resp => resp.json())
    //     .then(resp => {
    //       console.dir(resp)
    //
    //       console.log('upload complete')
    //     })
    // },
    doTruncate (str: string) {
      return truncate(str)
    },
    triggerNotification (message: string, error:boolean) {
      this.$emit('notification', {
        message,
        error
      })
    }
  },
  computed: {
    ...mapGetters([
      'getName',
      'getBalance',
      'getJKLBalance',
      'getQueue',
      'getAddress',
      'getNodeUrl',
      'getActiveDir',
      'getCurrentFiles',
      'getJackalContract',
      'getCurrentDir'
    ]),
    queueBlocklist () {
      return this.getQueue.map((file: any) => file.name)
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
