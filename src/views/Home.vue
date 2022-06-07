<template>
  <div class="home">
    <div class="gutter"></div>
    <div class="content">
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
        <Files :files="getCurrentFiles" :fetch="mkDownload" :mode="mode" :contract="contract" :url="getNodeUrl" />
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

import { coinConvert, getSigningClient, onAccountChange, refContract, useBank, viewingKeyManager } from '@stakeordie/griptape.js'

import { readFile, recursiveList, deleteTarget, upload } from '@/helpers/util'
import { genContract } from '@/helpers/contract'
import { fetchFile } from '@/helpers/fetch'
import { mapGetters, mapMutations } from 'vuex'
import { randomCaseString } from 'make-random'
import { encrypt } from '@/helpers/crypt'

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
    // location: 'home/www/myLoc',
    // directories: [
    //   {
    //     name: 'a',
    //     path: 'home/a'
    //   },
    //   {
    //     name: 'b',
    //     path: 'home/b'
    //   },
    //   {
    //     name: 'c',
    //     path: 'home/c'
    //   },
    //   {
    //     name: 'd',
    //     path: 'home/d'
    //   }
    // ],
    // files: [
    //   {
    //     name: 'first',
    //     type: 'txt',
    //     size: '0.4'
    //   },
    //   {
    //     name: 'second',
    //     type: 'pdf',
    //     size: '42'
    //   },
    //   {
    //     name: 'third',
    //     type: 'pdf',
    //     size: '42'
    //   },
    //   {
    //     name: 'fourth',
    //     type: 'txt',
    //     size: '69'
    //   },
    //   {
    //     name: 'fifth',
    //     type: 'pdf',
    //     size: '9'
    //   }
    // ],
    buf1: '',
    buf2: '',
    version: 'Beta : : 1.1',
    jklContract: 'secret1xw62a8huqwrcd6j0ha9avjj60dtt5me3qkuqm2',
    jklName: 'beta1',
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
      'updateNodeUrl',
      'updateJackalContractName',
      'updateJackalContractAddress',
      'updateCurrentDir'
    ]),
    updateCbDirs (dirs) {
      this.cbSets.dirs = dirs
    },
    updateCbFiles (files) {
      this.cbSets.files = files
    },
    async updateDir (location) {
      this.dDir = location.replace(/\/+$/, '')
      let skip = false

      await this.contract.get_contents(this.viewingKey(), `${this.addressBase}${this.dDir}/`)
        .then(async (resp) => {
          skip = true
          const parsed = JSON.parse(resp.file.contents)
          if (parsed.dir) {
            this.dirContents = await this.loadDirContents(this.dDir)
          } else {
            this.mkDownload({ name: this.dDir.split('/').slice(-1)[0], longName: `${this.addressBase}${this.dDir}/` })
          }
        })
        .catch(err => this.handleError(err, 'Invalid Path'))
      if (skip) {
        return
      }
      await this.buildDir(`${this.dDir}/`)
        .catch(err => this.handleError(err, 'Build Dir Failed'))
      this.dirContents = await this.loadDirContents(this.dDir)
    },
    regenVk () {
      if (typeof this.viewingKey() === 'undefined') {
        console.log('fuckery needed')
        this.setVk(false)
      }
      this.setVk(true)
    },
    async checkDir () {
      console.log(this.viewingKey())
      const testPath = `${this.addressBase}/test/`
      const signingClient = getSigningClient()

      const pushMsg = {
        create: {
          contents: `${Date.now()}`,
          path: testPath,
          pkey: 'a',
          skey: 'b'
        }
      }
      console.log('Testing Push')
      await signingClient.execute(this.jklContract, pushMsg)
        .then(resp => console.dir(resp))
        .catch(err => console.warn(err))

      const pullMsg = {
        get_contents: {
          behalf: this.walletData.address,
          key: this.viewingKey(),
          path: testPath
        }
      }
      console.log('Testing Pull')
      await signingClient.queryContractSmart(this.jklContract, pullMsg)
        .then(resp => console.dir(resp))
        .catch(err => console.warn(err))

      const delMsg = {
        remove: {
          path: `${this.addressBase}/test/`
        }
      }
      console.log('Testing Del')
      await signingClient.execute(this.jklContract, delMsg)
        .then(resp => console.dir(resp))
        .catch(err => console.warn(err))

      console.log('Testing Re-Pull')
      await signingClient.queryContractSmart(this.jklContract, pullMsg)
        .then(resp => console.dir(resp))
        .catch(err => console.warn(err))
    },
    removeAllQueueItems () {
      this.pendQueue = []
    },
    removeQueueItem (index) {
      this.pendQueue.splice(index, 1)
    },
    async removeUploadedItem (record) {
      this.processing = true
      // finish later
      // TODO
      await this.contract.remove({ path: record.longName })
        .then(resp => console.dir(resp))
        .catch(err => console.warn(err))
      const index = this.dirData.fileChildren.indexOf(record.longName)
      this.dirData.fileChildren.splice(index, 1)
      await this.saveDir(this.dirData)
      this.dirContents = await this.loadDirContents(this.dDir)
      this.processing = false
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
    async purge () {
      this.processing = true

      await this.loadDirContents('/beta')
        .catch(err => this.handleError(err, 'Beta pre-delete load failed'))

      const toDelete = await recursiveList(this.dirData, this.nodeUrl, this.viewingKey(), this.contract.get_contents)
        .catch(err => this.handleError(err, 'recursiveList build failed'))

      await this.contract.remove_multi(toDelete)
        .catch(err => this.handleError(err, 'remove_multi failed'))

      await this.buildDir('/beta/')
        .catch(err => this.handleError(err, 'Beta folder re-creation failed'))

      await this.loadDirContents('/beta')
        .catch(err => this.handleError(err, 'Beta folder post re-creation load failed'))

      this.processing = false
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
      await this.saveDir(this.dirData)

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
      await this.saveDir(this.dirData)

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
      this.updateNodeUrl(JSON.parse(Buffer.from((await this.contract.get_node_list(1)).data, 'base64').toString('utf8'))[0])
      await this.contract.you_up_bro()
        .then(async (resp) => {
          console.log('you_up_bro')
          console.dir(resp)
          // console.dir(resp.parse())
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
            await this.buildDir('/beta/')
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
            await this.buildDir('/beta/')
              .catch(err => {
                console.error('/beta Creation Failed')
                console.error(err)
              })
          }
        })
    },
    async buildDir (name) {
      const whoAmI = (name.startsWith('secret1')) ? name : `${this.getAddress}${name}`
      const bitz = whoAmI.replace(/\/+$/, '').split('/')
      bitz.pop()

      if (bitz.length > 1) {
        await this.contract.get_contents(this.viewingKey(), `${bitz.join('/')}/`)
          .then(async (resp) => {
            const record = {
              ...JSON.parse(resp.file.contents),
              name: 'fetchedDirectory'
            }
            await fetchFile(record, this.nodeUrl)
              .then(async (resp) => {
                const read = await readFile(resp.data, 'text')
                const tempDir = JSON.parse(read)
                tempDir.dirChildren.push(whoAmI)
                tempDir.dirChildren = [...new Set(tempDir.dirChildren)]
                tempDir.dirChildren.sort()
                await this.saveDir(tempDir)
              })
              .catch(err => this.handleError(err, 'Get parent dir contents failed'))
          })
          .catch(err => this.handleError(err, 'Find parent dir failed'))
      }

      await this.saveDir({
        whoAmI,
        dirChildren: [],
        fileChildren: []
      })
    },
    async singleUpload (file, isDir = false) {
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
    async saveDir (config) {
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
        .then(resp => console.dir(resp))
        .catch(err => {
          console.error(err)
        })
    },
    // TODO
    async lightLoadDirContents (dirPath) {
      return await this.contract.get_contents(this.viewingKey(), `${this.addressBase}${dirPath}/`)
        .then(async (resp) => {
          const record = {
            ...JSON.parse(resp.file.contents),
            name: 'fetchedDirectory'
          }
          return await fetchFile(record, this.nodeUrl)
            .then(async (resp) => {
              const read = await readFile(resp.data, 'text')
              return JSON.parse(read)
            })
            .catch(err => this.handleError(err, 'Light get file list failed'))
        })
        .catch(err => this.handleError(err, 'Light get contents failed'))
    },
    async loadDirContents (dirPath) {
      await this.contract.get_contents(this.viewingKey(), `${this.getAddress}${dirPath}/`)
        .then(async (resp) => {
          console.dir(resp.file)
          const s = resp.file.contents
          const js = JSON.parse(s)
          const record = {
            ...js,
            name: 'fetchedDirectory'
          }

          await fetchFile(record, this.getNodeUrl)
            .then(async (resp) => {
              console.log(resp.data)
              const read = await readFile(resp.data, 'text')
              console.log(read)
              const workingData = JSON.parse(read)
              const dirs = workingData.dirChildren
                .map(item => ({
                  name: item.replace(/\/+$/, '').split('/').pop(),
                  path: item.replace(this.addressBase, '')
                })) || []
              const files = workingData.fileChildren
                .map(item => {
                  const filename = item.split('/').slice(-1).pop()
                  return {
                    name: filename,
                    type: filename.split('.').slice(-1).pop(),
                    size: 0,
                    path: item
                  }
                }) || []
              this.updateCurrentDir(workingData)
              this.updateCurrentFolders(dirs)
              this.updateCurrentFiles(files)
            })
        })
    },
    // async accountSetup () {
    //   this.myKeplr = await getKeplr()
    //     .catch(err => this.handleError(err, 'Get Keplr failed'))
    //
    //   await this.myKeplr.experimentalSuggestChain(testnetConfig)
    //   this.nodes = await this.getAndParseNodes()
    //   await this.setNodeUrl(this.nodes[0])
    //
    //   await retry(bootstrap, 3, 500)
    //     .catch(err => this.handleError(err, 'Bootstrap attempts failed'))
    //
    //   this.chainId = await getClient().getChainId()
    //     .catch(err => this.handleError(err, 'Get chain id failed'))
    //   console.log(`Chain ID: ${this.chainId}`)
    //
    //   const fullResp = await this.myKeplr.getKey(this.chainId)
    //     .catch(err => this.handleError(err, 'Get key failed'))
    //
    //   this.walletData.name = fullResp.name
    //   this.walletData.address = fullResp.bech32Address
    //   // this.addressBase = fullResp.bech32Address.replace('secret1', '')
    //   this.addressBase = fullResp.bech32Address
    //
    //   // await this.processVk(this.viewingKey())
    //   await this.initAddress()
    //   this.dirContents = await this.loadDirContents(this.dDir)
    //
    //   await this.updateBalance()
    //
    //   if (!this.dirContents.files.length) {
    //     Swal.fire(
    //       'Welcome to Jackal BETA UI',
    //       [
    //         'We will share updates here as the Beta progresses. Thanks for participating!'
    //       ].join('<br />'),
    //       'info'
    //     )
    //   }
    //   this.loading = false
    // },
    updateBalance () {
      return useBank().getBalance(this.walletData.address)
        .then(allBalances => {
          const rawBalance = allBalances.result.filter(tkn => tkn.denom === 'uscrt')[0].amount
          this.walletData.balance = coinConvert(rawBalance, 6, 'human')
        })
        .catch(err => this.handleError(err, 'Get balance failed'))
    },
    estimateGas (str) {
      // console.log(str.length)
      const based = Buffer.from(str, 'utf8').toString('base64')
      // console.log(based.length)
      // const based = btoa(str)
      return 2000 + (30 * based.length)
    },
    async getAndParseNodes () {
      const nodeCount = await this.contract.get_node_list_size()
        .then(resp => {
          return Buffer.from(resp.data, 'base64').toString('utf8')
        })
        .then(str => Number(str))
      console.dir(nodeCount)
      return await this.contract.get_node_list(nodeCount)
        .then(resp => Buffer.from(resp.data, 'base64').toString('utf8'))
        .then(str => JSON.parse(str))
        .then(nodes => {
          console.log('Discovered Nodes:')
          console.dir(nodes)
          return [...new Set(nodes)]
        })
        .catch(err => this.handleError(err, 'Node fetch failed'))
    },
    setNodeUrl (newNode) {
      // console.log('setNodeUrl triggered')
      // console.log(newNode)
      this.activeNode = newNode
    },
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
      'getCurrentFiles'
    ]),
    // queueBlocklist () {
    //   return this.pendQueue.map(file => file.name)
    // },
    // nodeUrl () {
    //   return `https://${this.activeNode}`.replace(/\/*$/, '')
    // },
    contract () {
      this.updateJackalContractName(this.jklName)
      this.updateJackalContractAddress(this.jklContract)
      return genContract(this.jklName, this.jklContract)
    }
  },
  mounted () {
    // this.accountSetup()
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
      this.loadDirContents(this.getActiveDir)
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
