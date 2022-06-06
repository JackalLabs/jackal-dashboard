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
            <p>Jackal Network</p>
            <p class="grey-text">42 JKL</p>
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
        <div class="dropzone" @drop="doDrop">
          <div v-if="!getQueue.length" class="waiting">
            <UploadIcon/>
            <div class="dragndrop">
              <p class="grey-text">Drag and drop files</p>
              <p class="grey-text">or</p>
            </div>
            <input id="fileUpload" multiple @change="addSingles" type="file" ref="singleFile" hidden>
            <button @click="triggerPicker" class="primary-btn">Browse Files</button>
          </div>
          <div v-else-if="getQueue.length" class="ready">
            <div class="queue-list">
              <div v-for="(item, index) in getQueue" :key="index" class="file">
                <span>{{ truncate(item.name) }}</span><button><component :is="svg.cancel" :key="index" /></button>
              </div>
            </div>
            <button @click="processUploads" class="primary-btn">Encrypt & Upload</button>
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
import { mapGetters, mapMutations, useStore } from 'vuex'
import { genContract } from '@/helpers/contract'
import { randomCaseString } from 'make-random'
import { encrypt } from '@/helpers/crypt'
import { upload } from '@/helpers/util'
import { updateScrtBalance } from '@/helpers/money'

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
    jklContract: 'secret1xw62a8huqwrcd6j0ha9avjj60dtt5me3qkuqm2',
    jklName: 'beta1',
    store: null,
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
    ...mapMutations([
      'updateCurrentFiles',
      'updateCurrentFolders',
      'updateQueue',
      'updateCurrentDir'
    ]),
    truncate (str: string) {
      return (str.length > 20) ? `${str.substr(0, 20)} ...` : str
    },
    async doDrop (e: DragEvent) {
      // const Store = useStore()
      e.preventDefault()
      console.dir(e.dataTransfer)
      console.dir(this.store)

      const preQueue: any[] = []
      if (e.dataTransfer?.items) {
        preQueue.push(...[...e.dataTransfer.items]
          .filter(file => file.kind === 'file')
          .filter(file => !this.queueBlocklist.includes(file.getAsFile()?.name))
          .map(file => ({
            file: file.getAsFile(),
            name: file.getAsFile()?.name,
            status: 'Queued'
          })))
      } else if (e.dataTransfer?.files) {
        const files = e.dataTransfer?.files || []
        preQueue.push(...[...files]
          .filter(file => !this.queueBlocklist.includes(file.name))
          .map(file => ({
            file: file,
            name: file.name,
            status: 'Queued'
          })))
      } else {
        console.log('trouble')
        // do nothing
      }
      this.updateQueue(preQueue)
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
    async singleUpload (file: any, isDir = false) {
      const ret = {
        pkey: '',
        skey: '',
        contents: '',
        meta: ''
      }
      const key = await randomCaseString(128)
      ret.pkey = await randomCaseString(16)
      ret.skey = await randomCaseString(16)
      const { meta, eFile } = await encrypt(file, key)
      return await upload(eFile, this.getNodeUrl, {
        address: this.getAddress,
        pkey: ret.pkey,
        skey: ret.skey
      })
        .then(async (resp) => {
          console.dir(resp)
          if (!resp.ok) {
            this.handleError(resp.statusText, 'Upload Network Error')
            return
          }
          // @ts-ignore
          resp.json.key = key
          // @ts-ignore
          resp.json.dir = isDir
          ret.contents = JSON.stringify(resp.json)
          ret.meta = meta
          return ret
        })
        .catch(err => {
          this.handleError(err, 'JACKAL requires adblock to be disabled')
          throw new Error('Disable AdBlocker')
        })
      // return ret
    },
    async processUploads () {
      // Short circuit
      if (!this.getQueue.length) {
        return false
      }
      const scrtData = {
        contents_list: [],
        path_list: [],
        pkey_list: [],
        skey_list: []
      }
      const sessionContract = this.contract
      console.log(sessionContract)
      const fosterKids = this.getCurrentFiles
      for (let i = 0; i < this.getQueue.length; i++) {
        const curr = this.getQueue[i]
        if (curr.status !== 'Encrypted') {
          console.log('Encrypting...')
          const uploadResult = await this.singleUpload(curr.file, false)
          const storagePath = `${this.getAddress}${this.getActiveDir}/${uploadResult.meta}`

          // @ts-ignore
          scrtData.contents_list.push(uploadResult.contents)
          // @ts-ignore
          scrtData.path_list.push(storagePath)
          // @ts-ignore
          scrtData.pkey_list.push(uploadResult.pkey)
          // @ts-ignore
          scrtData.skey_list.push(uploadResult.skey)

          fosterKids.push(storagePath)
        } else {
          console.log('Already Encrypted')
        }
      }

      if (scrtData.path_list.length) {
        // TODO
        console.dir(scrtData)
        console.log('eee')
        const dir = this.getCurrentDir

        await sessionContract.create_multi(scrtData)
          .then(async (resp: any) => {
            this.updateCurrentFiles([...new Set(fosterKids)].sort())
            console.log(fosterKids)
            dir.fileChildren = [
              ...dir.fileChildren,
              ...fosterKids
            ]

            this.saveDir(dir)

            scrtData.pkey_list.forEach(pkey => {
              this.afterContractSave(pkey)
            })
            console.log(resp)
            console.log('pushed')
          })
      }

      updateScrtBalance(this.store)
      this.updateQueue([])
    },
    afterContractSave (pkey: string) {
      const data = new FormData()
      data.append('pkey', pkey)
      fetch(`https://${this.getNodeUrl}/finish_upload`, {
        method: 'POST',
        body: data
      })
        .then(resp => resp.json())
        .then(resp => console.dir(resp))
    },
    async saveDir (config: any) {
      console.log(config)
      const { whoAmI } = config
      console.log('YEET: ' + whoAmI)
      const tmpFile = new File([JSON.stringify(config)], whoAmI)
      const uploadResult = await this.singleUpload(tmpFile, true)

      const forScrt = {
        contents: uploadResult.contents,
        path: whoAmI,
        pkey: uploadResult.pkey,
        skey: uploadResult.skey
      }

      console.dir(forScrt)

      await this.contract.create(forScrt)
        .then((resp: any) => console.dir(resp))
        .catch((err: any) => {
          console.error(err)
        })
    }
  },
  computed: {
    ...mapGetters([
      'getName',
      'getBalance',
      'getQueue',
      'getAddress',
      'getNodeUrl',
      'getActiveDir',
      'getCurrentFiles',
      'getJackalContractAddress',
      'getJackalContractName',
      'getCurrentDir'
    ]),
    queueBlocklist () {
      return this.getQueue.map((file: any) => file.name)
    },
    contract () {
      return genContract(this.getJackalContractName, this.getJackalContractAddress)
    }
  },
  mounted () {
    this.store = useStore()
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
