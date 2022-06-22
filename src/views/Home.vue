<template>
  <div class="home">
    <div class="content">
        <h2>Yeet: {{testVariable}}</h2>
        <button @click="testBoi">click me</button>
      <div class="topper">
        <Breadcrumbs :location="getActiveDir.substring(1)"/>
        <button class="settings btn">
          <component :is="svg.settings" />
        </button>
      </div>
      <div>
        <h2>Available Folders</h2>
        <Folders @new-loc="updateDir" :dirs="getCurrentFolders" :mode="mode"/>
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
        <Files :files="getCurrentFiles" :fetch="mkDownload" :mode="mode" :url="getNodeUrl" />
      </div>
    </div>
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

import { onAccountChange, refContract, viewingKeyManager } from '@stakeordie/griptape.js'

import { readFile, deleteTarget, buildDir, saveDir, loadDirContents } from '@/helpers/util'
import { fetchFile } from '@/helpers/fetch'
import { mapGetters, mapMutations } from 'vuex'

onAccountChange(() => {
  window.location.reload()
})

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
    buf1: '',
    buf2: '',
    myKeplr: null,
    walletData: {
      address: '',
      balance: 0,
      name: ''
    },
    addressBase: '',
    chainId: '',
    hoverOpacity: '',
    pendQueue: [],
    dDir: '/beta',
    dirData: {
      dirChildren: [],
      fileChildren: [],
      whoAmI: ''
    },
    dirContents: {},
    displayClear: false,
    loading: true,
    processing: false,
    nodes: [],
    activeNode: '',
    cbSets: {
      dirs: [],
      files: []
    }
  }),
  methods: {
    ...mapMutations([
      'updateCurrentFolders',
      'updateCurrentFiles',
      'updateActiveDir',
      'updateCurrentDir'
    ]),
    async updateDir (location) {
      this.dDir = location.replace(/\/+$/, '')
      let skip = false

      await this.contract.get_contents(this.viewingKey(), `${this.addressBase}${this.dDir}/`)
        .then(async (resp) => {
          skip = true
          const parsed = JSON.parse(resp.file.contents)
          if (parsed.dir) {
            this.dirContents = await loadDirContents(this.dDir)
          } else {
            this.mkDownload({ name: this.dDir.split('/').slice(-1)[0], longName: `${this.addressBase}${this.dDir}/` })
          }
        })
        .catch(err => this.handleError(err, 'Invalid Path'))
      if (skip) {
        return
      }
      await buildDir(`${this.dDir}/`, this.viewingKey())
        .catch(err => this.handleError(err, 'Build Dir Failed'))
      this.dirContents = await loadDirContents(this.dDir)
    },
    async mkDownload (record) {
      await this.contract.get_contents(this.viewingKey(), record.longName)
        .then(async (resp) => {
          console.dir(resp)
          const fullRecord = {
            ...JSON.parse(resp.file.contents),
            name: record.name
          }
          const fileData = await fetchFile(fullRecord, this.nodeUrl)
          const file = new File([fileData.data], fileData.name)
          const aTag = document.createElement('a')
          aTag.href = URL.createObjectURL(file)
          aTag.download = fileData.name
          aTag.target = '_blank'
          aTag.click()
        })
    },
    async deleteDir (path) {
      this.processing = true
      const toDelete = await deleteTarget(path, this.nodeUrl, this.viewingKey(), this.contract.get_contents)
        .catch(err => this.handleError(err, 'Single deleteTarget build failed'))
      console.log('toDelete')
      console.dir(toDelete)
      await this.contract.remove_multi(toDelete)
        .catch(err => this.handleError(err, 'Single remove_multi failed'))

      this.dirData.dirChildren = this.dirData.dirChildren.filter(dir => dir !== path)
      await saveDir(this.dirData)

      this.processing = false
    },
    async deleteList () {
      this.processing = true
      const { dirs, files } = this.cbSets
      const deletionList = []
      for (let i = 0; i < dirs.length; i++) {
        const toDelete = await deleteTarget(dirs[i], this.nodeUrl, this.viewingKey(), this.contract.get_contents)
          .catch(err => this.handleError(err, 'List deleteTarget build failed'))
        deletionList.push(...toDelete)
      }
      deletionList.push(...files)

      console.log('deletionList')
      console.dir(deletionList)

      await this.contract.remove_multi(deletionList)
        .catch(err => this.handleError(err, 'List remove_multi failed'))

      const { fileChildren, dirChildren } = this.dirData
      this.dirData.fileChildren = fileChildren.filter(file => !files.includes(file))
      this.dirData.dirChildren = dirChildren.filter(dir => !dirs.includes(dir))
      await saveDir(this.dirData)

      this.processing = false
    },
    async setVk (exists) {
      const refCon = refContract(this.contract.id)
      await refCon.create_viewing_key()
        .then(resp => {
          const respObj = resp.parse()
          console.dir(respObj)
          if (exists) {
            viewingKeyManager.set(refCon, respObj.create_viewing_key.key)
          } else {
            viewingKeyManager.add(refCon, respObj.create_viewing_key.key)
          }
        })
        .catch(() => console.warn('Set viewing key failed'))
    },
    async verifyVk () {
      console.log(`this : ${this.getAddress}/`)
      return await this.contract.get_contents(this.viewingKey(), `${this.getAddress}/`)
        .then(resp => {
          console.dir(resp)
          return true
        })
        .catch(() => {
          console.warn('Viewing key verification failed')
          return false
        })
    },
    async processVk (key) {
      if (key) {
        const valid = await this.verifyVk()
        console.log(valid)
        if (valid) {
          // do nothing
        } else {
          await this.setVk(true)
        }
      } else {
        console.warn('No Viewing Key Saved, Creating...')
        await this.setVk(false)
      }
    },
    viewingKey () {
      return viewingKeyManager.get(this.contract.at)
    },
    // TODO
    async initAddress () {
      await this.contract.you_up_bro()
        .then(async (resp) => {
          console.log('you_up_bro')
          console.dir(resp)
          if (resp.init) {
            console.log('Already Init')
            const vk = this.viewingKey()
            console.log(vk)
            const vks = await this.processVk(vk)
            console.log(vk)
            let skip = false
            await this.contract.get_contents(this.viewingKey(), `${this.getAddress}/beta/`)
              .then(() => {
                console.log('/beta Exists')
                skip = true
              })
              .catch(err => this.handleError(err, '/beta folder does not exist'))
            if (skip) {
              return
            }
            await buildDir('/beta/', this.viewingKey())
              .catch(err => this.handleError(err, 'Re-init beta folder creation failed'))
          } else {
            console.log('Init Needed')
            await this.contract.init_address()
              .then(async (resp) => {
                console.dir(resp)
                const parsed = resp.parse()
                console.dir(parsed)
                await this.processVk(parsed.create_viewing_key.key)
              })
              .catch(err => {
                console.error('Init Failed')
                console.error(err)
              })
            await buildDir('/beta/', this.viewingKey())
              .catch(err => {
                console.error('/beta Creation Failed')
                console.error(err)
              })
          }
        })
    },
    testBoi () {
      console.log('clicked')
      console.log(this.getCurrentFiles)
    },
    // async loadDirContents (dirPath) {
    //   await this.contract.get_contents(this.viewingKey(), `${this.getAddress}${dirPath}/`)
    //     .then(async (resp) => {
    //       console.dir(resp.file)
    //       const s = resp.file.contents
    //       const js = JSON.parse(s)
    //       const record = {
    //         ...js,
    //         name: 'fetchedDirectory'
    //       }

    //       await fetchFile(record, this.getNodeUrl)
    //         .then(async (resp) => {
    //           console.log(resp.data)
    //           const read = await readFile(resp.data, 'text')
    //           console.log(read)
    //           const workingData = JSON.parse(read)
    //           const dirs = workingData.dirChildren
    //             .map(item => ({
    //               name: item.replace(/\/+$/, '').split('/').pop(),
    //               path: item.replace(this.addressBase, '')
    //             })) || []
    //           const files = workingData.fileChildren
    //             .map(item => {
    //               const filename = item.split('/').slice(-1).pop()
    //               return {
    //                 name: filename,
    //                 type: filename.split('.').slice(-1).pop(),
    //                 size: 0,
    //                 path: item
    //               }
    //             }) || []
    //           this.updateCurrentDir(workingData)
    //           this.updateCurrentFolders(dirs)
    //           this.updateCurrentFiles(files)
    //         })
    //     })
    // },
    handleError (err, msg) {
      console.warn(msg)
      console.error(err)
      this.processing = false
    }
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getNodeUrl',
      'getActiveDir',
      'getCurrentFolders',
      'getCurrentFiles',
      'getJackalContract'
    ]),
    contract () {
      return this.getJackalContract
    }
  },
  mounted () {
    const init = async () => {
      console.log('initializing account...')
      if (this.getAddress === '' || this.getAddress == null) {
        setTimeout(() => {
          init()
        }, 500)
        return null
      }
      await this.initAddress()
      this.updateActiveDir('/beta')
      console.log(this.getActiveDir)
      loadDirContents(this.getActiveDir)
    }
    init()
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
