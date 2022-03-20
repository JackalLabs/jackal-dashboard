<template>
  <div v-if="loading" class="loader">
<!--    <Loading />-->
    <Offline />
  </div>
  <div v-else id="main" @dragover="doDragover" @drop="doDrop">
    <Header @change-node="setNodeUrl" :func2="initAddress" :func3="regenVk" :func5="checkDir" :func6="purge" :wallet="walletData" :version="version" :nodes="nodes" :active-node="activeNode" class="top-nav" />
    <LeftBar @singles="addSingles" :files="pendQueue" :abort="removeAllQueueItems" :push="processUploads" :remove="removeQueueItem" class="left-bar" />
    <CoreView @new-loc="updateDir" :contents="dirContents" :fetch="mkDownload" :delete-item="removeUploadedItem" :processing="processing" :location="dDir" class="core-view"/>
  </div>
</template>

<script>
import Header from './components/Header.vue'
import LeftBar from './components/LeftBar.vue'
import CoreView from './components/CoreView.vue'
// import Loading from '@/components/Loading'
import Offline from '@/components/Offline'

import { randomCaseString } from 'make-random'
import Swal from 'sweetalert2'
import { bootstrap, coinConvert, getClient, getKeplr, getSigningClient, onAccountChange, refContract, useBank, viewingKeyManager } from '@stakeordie/griptape.js'

import { retry, testnetConfig, upload, download, readFile } from './helpers/util'
import { genContract } from './helpers/contract'
import { decrypt, decryptString, encrypt } from '@/helpers/crypt'

onAccountChange(() => {
  window.location.reload()
})

export default {
  name: 'App',
  components: {
    Header,
    LeftBar,
    CoreView,
    // Loading,
    Offline
  },
  data: () => ({
    version: 'Alpha : : 4.2',
    // jklContract: 'secret1pe3484k8n7eqw8me7xjv5ad2nyes9a89tafu7g',
    // jklContract: 'secret17l37wjgu7d96vgzetwtcxt88247rdakpqpujn0',
    // jklContract: 'secret15dv7gepjt93rkrcvw0qlz64ade8rj80v3q0j0p',
    // jklContract: 'secret1t6ta5cncc5dhqr2uwvf22dmw9la35rf5aq6nkm',
    // jklContract: 'secret1ugjkpaeumwsn8tcerttayxq460whk0gtaxs9w3',
    // jklContract: 'secret1epm82uygswvgzy32es2nu4fnjsztfln8mud84k',
    // jklContract: 'secret1qkpmgeneefwxdejqalhqwmqh9d8v9gna0f25xr',
    jklContract: 'secret18yfcpejtrlsmydy8rvasceykjhhjkwd5u90x45',
    // jklName: 'j@ckalfebeleven',
    // jklName: 'jackal0225',
    // jklName: 'goaway',
    jklName: 'goaway2',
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
    dDir: '/alpha',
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
    activeNode: ''
  }),
  methods: {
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
    async fetchFile (record) {
      return await download(record, this.nodeUrl)
        .then(async (resp) => {
          const data = await resp.file.text()
          const [name, content] = data.split('\n')
          const decryptName = decryptString(name, record.key)
          const decryptContent = decrypt(content, record.key)

          // console.log('--- FILE ---')
          // console.log(decryptName)
          // console.dir(decryptContent)
          // console.log('--- ---- ---')

          return {
            data: decryptContent,
            name: decryptName
          }
        })
        .catch(err => this.handleError(err, 'Decryption failed, check console'))
    },
    async mkDownload (record) {
      await this.contract.get_contents(this.viewingKey(), record.longName)
        .then(async (resp) => {
          console.dir(resp)
          const fullRecord = {
            ...JSON.parse(resp.file.contents),
            name: record.name
          }
          const fileData = await this.fetchFile(fullRecord)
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
      // finish later
      // TODO
      // await this.contract.remove({ path: record.longName })
      //   .then(resp => console.dir(resp))
      //   .catch(err => console.warn(err))
      // const index = this.dirData.fileChildren.indexOf(record.longName)
      // this.dirData.fileChildren.splice(index, 1)
      // await this.saveDir(this.dirData)
      // this.dirContents = await this.loadDirContents(this.dDir)
      // this.processing = false

      const folderDetails = { name: 'alpha/', path: '/' }

      console.log('Gas Estimate for: folderDetails')
      console.log(this.estimateGas(JSON.stringify(folderDetails)))

      // TODO
      await this.contract.remove_folder(folderDetails)
        .then(async (resp) => {
          await this.contract.create_folder(folderDetails)
            .then(resp => console.dir(resp))
            .catch(err => this.handleError(err, 'Purge folder creation failed'))
          console.dir(resp)
        })
        .catch(err => this.handleError(err, 'Purge folder deletion failed'))

      await this.updateBalance()
      this.dirContents = await this.loadDirContents(this.dDir)
      console.log('Purged')
      this.processing = false
    },
    async singleUpload (file, isDir = false) {
      const ret = {}
      const key = await randomCaseString(128)
      ret.pkey = await randomCaseString(16)
      ret.skey = await randomCaseString(16)
      const { meta, eFile } = await encrypt(file, key)
      return await upload(eFile, this.nodeUrl, {
        address: this.walletData.address,
        pkey: ret.pkey,
        skey: ret.skey
      })
        .then(async (resp) => {
          console.dir(resp)
          if (!resp.ok) {
            this.handleError(resp.statusText, 'Upload Network Error')
            return
          }
          resp.json.key = key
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
      if (!this.pendQueue.length) {
        return false
      }
      const conflicts = []
      this.processing = true
      const scrtData = {
        contents_list: [],
        path_list: [],
        pkey_list: [],
        skey_list: []
      }
      const sessionContract = this.contract
      for (let i = 0; i < this.pendQueue.length; i++) {
        const curr = this.pendQueue[i]
        if (curr.status !== 'Encrypted') {
          if (this.uploadBlocklist.includes(curr.file.name)) {
            conflicts.push(curr.file.name)
            console.log('exists')
            continue
          }
          console.log('Encrypting...')
          const uploadResult = await this.singleUpload(curr.file, false)
          const storagePath = `${this.addressBase}${this.dDir}/${uploadResult.meta}`

          scrtData.contents_list.push(uploadResult.contents)
          scrtData.path_list.push(storagePath)
          scrtData.pkey_list.push(uploadResult.pkey)
          scrtData.skey_list.push(uploadResult.skey)

          this.dirData.fileChildren.push(storagePath)
          console.dir(this.dirData)
        } else {
          console.log('Already Encrypted')
        }
      }

      if (scrtData.path_list.length) {
        console.log('Gas Estimate for: scrtData')
        console.log(this.estimateGas(JSON.stringify(scrtData)))

        // TODO
        console.dir(scrtData)
        await sessionContract.create_multi(scrtData)
          .then(async (resp) => {
            this.dirData.fileChildren = [...new Set(this.dirData.fileChildren)]
            this.dirData.fileChildren.sort()
            await this.saveDir(this.dirData)
            this.dirContents = await this.loadDirContents(this.dDir)
            scrtData.pkey_list.forEach(pkey => {
              this.afterContractSave(pkey)
            })
            console.log(resp)
            console.log('pushed')
          })
          .catch(err => {
            this.handleError(err, 'Upload push to contract failed')
          })
        console.dir(this.dirData)
      }

      if (conflicts.length) {
        Swal.fire(
          'Conflict Found',
          [
            'The following files have not been uploaded as a previous version exists:',
            ...conflicts
          ].join('<br />'),
          'warning'
        )
      }

      await this.updateBalance()
      this.removeAllQueueItems()
      this.processing = false
    },
    afterContractSave (pkey) {
      const data = new FormData()
      data.append('pkey', pkey)
      fetch(`${this.nodeUrl}/finish_upload`, {
        method: 'POST',
        body: data
      })
        .then(resp => resp.json())
        .then(resp => console.dir(resp))
        .catch(err => this.handleError(err, 'finish_upload failed'))
    },
    addSingles (files) {
      const toDrop = {
        dataTransfer: {},
        preventDefault: () => { console.log('Add Single') }
      }
      if (files[0].kind === 'file') {
        toDrop.dataTransfer.items = files
      } else {
        toDrop.dataTransfer.files = files
      }
      this.doDrop(toDrop)
    },
    doDrop (e) {
      console.log('File(s) dropped')
      e.preventDefault()
      this.hoverOpacity = ''

      if (e.dataTransfer.items) {
        this.pendQueue.push(...[...e.dataTransfer.items]
          .filter(file => file.kind === 'file')
          .filter(file => !this.queueBlocklist.includes(file.getAsFile().name))
          .map(file => ({
            file: file.getAsFile(),
            name: file.getAsFile().name,
            status: 'Queued'
          })))
      } else {
        this.pendQueue.push(...[...e.dataTransfer.files]
          .filter(file => !this.queueBlocklist.includes(file.name))
          .map(file => ({
            file: file,
            name: file.name,
            status: 'Queued'
          })))
      }
      this.pendQueue = this.pendQueue.filter(file => file.status === 'Queued')
    },
    doDragover (e) {
      this.hoverOpacity = 0.7
      e.preventDefault()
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
      console.log(`this : ${this.addressBase}/`)
      return await this.contract.get_contents(this.viewingKey(), `${this.addressBase}/`)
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
          // console.dir(resp.parse())
          if (resp.init) {
            console.log('Already Init')
            await this.processVk(this.viewingKey())
            let skip = false
            await this.contract.get_contents(this.viewingKey(), `${this.addressBase}/alpha/`)
              .then(() => {
                console.log('/alpha Exists')
                skip = true
              })
              .catch(err => this.handleError(err, '/alpha folder does not exist'))
            if (skip) {
              return
            }
            await this.buildDir('/alpha/')
              .catch(err => this.handleError(err, 'Re-init alpha folder creation failed'))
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
            await this.buildDir('/alpha/')
              .catch(err => {
                console.error('/alpha Creation Failed')
                console.error(err)
              })
          }
        })
    },
    async buildDir (name) {
      const whoAmI = (name.startsWith('secret1')) ? name : `${this.addressBase}${name}`
      const bitz = whoAmI.replace(/\/+$/, '').split('/')
      bitz.pop()

      if (bitz.length > 1) {
        await this.contract.get_contents(this.viewingKey(), `${bitz.join('/')}/`)
          .then(async (resp) => {
            const record = {
              ...JSON.parse(resp.file.contents),
              name: 'fetchedDirectory'
            }
            await this.fetchFile(record, this.nodeUrl)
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
    async loadDirContents (dirPath) {
      return await this.contract.get_contents(this.viewingKey(), `${this.addressBase}${dirPath}/`)
        .then(async (resp) => {
          console.log('resp.file')
          console.dir(resp.file)
          const record = {
            ...JSON.parse(resp.file.contents),
            name: 'fetchedDirectory'
          }

          return await this.fetchFile(record, this.nodeUrl)
            .then(async (resp) => {
              const ret = {}
              console.dir(resp)
              const read = await readFile(resp.data, 'text')
              console.dir(read)
              this.dirData = JSON.parse(read)
              // Do something with dirs
              ret.dirs = this.dirData.dirChildren
                .map(item => ({
                  // name: item.split('/').slice(-1).pop(),
                  name: item.replace(/\/+$/, '').split('/').pop(),
                  longName: item.replace(this.addressBase, '')
                })) || []
              ret.files = this.dirData.fileChildren
                .map(item => ({
                  name: item.split('/').slice(-1).pop(),
                  longName: item
                })) || []
              return ret
            })
            .catch(err => this.handleError(err, 'Get file list failed'))
        })
        .catch(err => this.handleError(err, 'Get contents failed'))
    },
    async accountSetup () {
      this.myKeplr = await getKeplr()
        .catch(err => this.handleError(err, 'Get Keplr failed'))

      await this.myKeplr.experimentalSuggestChain(testnetConfig)
      this.nodes = await this.getAndParseNodes()
      await this.setNodeUrl(this.nodes[0])

      await retry(bootstrap, 3, 500)
        .catch(err => this.handleError(err, 'Bootstrap attempts failed'))

      this.chainId = await getClient().getChainId()
        .catch(err => this.handleError(err, 'Get chain id failed'))
      console.log(`Chain ID: ${this.chainId}`)

      const fullResp = await this.myKeplr.getKey(this.chainId)
        .catch(err => this.handleError(err, 'Get key failed'))

      this.walletData.name = fullResp.name
      this.walletData.address = fullResp.bech32Address
      // this.addressBase = fullResp.bech32Address.replace('secret1', '')
      this.addressBase = fullResp.bech32Address

      // await this.processVk(this.viewingKey())
      await this.initAddress()
      this.dirContents = await this.loadDirContents(this.dDir)

      await this.updateBalance()

      if (!this.dirContents.files.length) {
        Swal.fire(
          'Welcome to Jackal Alpha UI',
          [
            'This is a drag-and-drop interface! No need to select files!',
            'If nothing happens when you click upload, make sure you have files in the queue!',
            'Click file names after uploading to download the files!',
            'Single-file deletion is not supported yet, this is not a bug!',
            'Hard Reset requires approving 2 transactions. This is not a bug!'
          ].join('<br />'),
          'info'
        )
      }
      this.loading = false
    },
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
      console.error(msg)
      console.error(err)
      this.processing = false
    },
    dead: () => {
      // "rpc error: code = Unauthenticated desc = encrypted: {"unauthorized":{}}: query contract failed (HTTP 500)"
    }
  },
  computed: {
    uploadBlocklist () {
      return this.dirContents.files.map(file => file.name)
    },
    queueBlocklist () {
      return this.pendQueue.map(file => file.name)
    },
    nodeUrl () {
      return `https://${this.activeNode}`.replace(/\/*$/, '')
    },
    contract () {
      return genContract(this.jklName, this.jklContract)
    }
  },
  mounted () {
    // this.accountSetup()
  }
}
</script>

<style>
@font-face {
  font-family: CooperHewitt;
  font-display: auto;
  src: url('./assets/fonts/Cooper-Hewitt/cooper-hewitt.heavy.otf') format('opentype');
}

html, body {
  margin: 0;
  padding: 0;
}

.loader {
  height: 100vh;
  width: 100vw;
}

#main {
  font-family: CooperHewitt;
  opacity: v-bind(hoverOpacity);
  background-color: #F3EDD7;
  color: #F3EDD7;
  height: 100vh;
  width: 100vw;
  display: grid;
  gap: 15px;
  grid-template-columns: 1fr;
  grid-template-areas:
    "core";
}

.top-nav {
  grid-area: topnav;
  min-height: 75px;
  background-color: #F3EDD7;
}

.left-bar {
  grid-area: leftbar;
  min-width: 100%;
  background-color: #F3EDD7;
  overflow: auto;
}

.core-view {
  grid-area: core;
  min-height: calc(100vh - 90px);
  min-width: 100%;
  overflow: auto;
}

@media (max-width: 599px) {
  .core-view {
    height: 100%;
    width: 100%;
  }

  .top-nav, .left-bar {
    display: none;
  }
}

@media (min-width: 600px) {
  #main {
    grid-template-columns: 2fr 3fr;
    grid-template-areas:
      "topnav   topnav"
      "leftbar  core";
  }
}
</style>
