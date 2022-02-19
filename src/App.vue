<template>
  <div v-if="loading" class="loader">
    <Loading />
  </div>
  <div v-else id="main" @dragover="doDragover" @drop="doDrop">
    <Header :func2="initAddress" :func3="regenVk" :func5="checkDir" :func6="purge" :wallet="walletData" :version="version" class="top-nav" />
    <LeftBar @singles="addSingles" :files="pendQueue" :abort="removeAllQueueItems" :push="processUploads" :remove="removeQueueItem" class="left-bar" />
    <CoreView :contents="dirContents" :fetch="fetchFile" :processing="processing" class="core-view"/>
  </div>
</template>

<script>
import Header from './components/Header.vue'
import LeftBar from './components/LeftBar.vue'
import CoreView from './components/CoreView.vue'
import Loading from "@/components/Loading";


import CryptoJS from 'crypto-js'
import {randomCaseString} from 'make-random'
import Swal from 'sweetalert2';
import {bootstrap, coinConvert, createContract, getClient, getKeplr, onAccountChange, refContract, useBank, viewingKeyManager} from '@stakeordie/griptape.js';
import {retry, testnetConfig} from './helpers'

onAccountChange(() => {
  window.location.reload();
})

export default {
  name: 'App',
  components: {
    Header,
    LeftBar,
    CoreView,
    Loading,
  },
  data: () => ({
    version: 'Alpha : : 3.0',
    // jklContract: 'secret1pe3484k8n7eqw8me7xjv5ad2nyes9a89tafu7g',
    // jklContract: 'secret17l37wjgu7d96vgzetwtcxt88247rdakpqpujn0',
    // jklContract: 'secret15dv7gepjt93rkrcvw0qlz64ade8rj80v3q0j0p',
    // jklContract: 'secret1t6ta5cncc5dhqr2uwvf22dmw9la35rf5aq6nkm',
    // jklContract: 'secret1ugjkpaeumwsn8tcerttayxq460whk0gtaxs9w3',
    jklContract: 'tbd',
    // jklName: 'j@ckalfebeleven',
    jklName: 'tbd',
    dDir: '/alpha/',
    myKeplr: null,
    walletData: {
      address: '',
      balance: 0,
      name: '',
    },
    chainId: '',
    hoverOpacity: '',
    pendQueue: [],
    dirContents: [],
    displayClear: false,
    loading: true,
    processing: false,
    nodes: []
  }),
  methods: {

    // setIntegrity: async (fileContent) => {
    //   const integ = CryptoJS.SHA256(fileContent)
    //   this.sign(integ)
    //   .then(resp => console.dir(resp))
    //   .catch(err => console.error(err))
    // },
    //
    // sign: (msg) => {
    //   return this.myKeplr.signArbitrary(this.chainId, this.walletData.address, msg)
    // },
    regenVk() {
      if (typeof this.viewingKey() === 'undefined') {
        console.log('fuckery needed')
        this.setVk(false)
      }
      this.setVk(true)
    },
    generateAesKey: () => {
      return randomCaseString(128)
    },
    checkDir() {
      console.log(this.viewingKey())
      this.contract.get_folder_contents(this.dDir)
        .then(resp => console.dir(resp))
        .catch(err => this.handleError(err, 'Unable to read directory'))
    },
    removeAllQueueItems() {
      this.pendQueue = []
    },
    removeQueueItem(index) {
      this.pendQueue.splice(index, 1)
    },
    fetchFile(record) {
      const { cid, dataId, displayName, key} = record
      this.download(cid, dataId, displayName, key)
        .then(async (resp) => {
          const data = await resp.file.text()
          const [name, content] = data.split('\n')
          const decryptName = this.decryptString(name, key)
          const decryptContent = this.decrypt(content, key)

          console.log('--- FILE ---')
          console.log(decryptName)
          console.dir(decryptContent)
          console.log('--- ---- ---')

          const file = new File([decryptContent], decryptName)
          const aTag = document.createElement("a")
          aTag.href = URL.createObjectURL(file)
          aTag.download = decryptName
          aTag.target = '_blank'
          aTag.click()
        })
        .catch(err => this.handleError(err, 'Decryption failed, check console'))
    },
    checkTree() {
      this.contract.get_big_tree()
        .then(resp => console.dir(resp))
        .catch(err => this.handleError(err, 'Tree read failed'))
    },
    async purge() {
      this.processing = true
      const folderDetails = {name: 'alpha', path: '/'}

      console.log('Gas Estimate for: folderDetails')
      console.log(this.estimateGas(JSON.stringify(folderDetails)))

      await this.contract.remove_folder(folderDetails)
        .then(async (resp) => {
          await this.contract.create_folder(folderDetails)
            .then(resp => console.dir(resp))
            .catch(err => this.handleError(err, 'Purge folder creation failed'))
          console.dir(resp)
        })
        .catch(err => this.handleError(err, 'Purge folder deletion failed'))
      
      await this.updateBalance()
      await this.loadDirContents(this.dDir)
      console.log('Purged')
      this.processing = false
    },
    prettyName(longName) {
      return encodeURIComponent(longName.substring(0, Math.min(30, longName.length))).replaceAll(/%|\./g, '')
    },
    async processUploads() {
      // Short circuit
      if (!this.pendQueue.length) {
        return false
      }
      const conflicts = []
      this.processing = true
      const scrtData = {
        contents_list: [],
        name_list: [],
        path: this.dDir,
        pkeys: [],
        skeys: []
      }
      const sessionContract = this.contract
      for (let i = 0; i < this.pendQueue.length; i++) {
        const curr = this.pendQueue[i]
        if (curr.status !== 'Encrypted') {
          if (this.blocklist.includes(curr.file.name)) {
            conflicts.push(curr.file.name)
            console.log('exists')
            continue
          }
          console.log('Encrypting...')
          const key = await this.generateAesKey()
          const pkey = await this.generateAesKey()
          const skey = await this.generateAesKey()
          const { meta, file } = await this.encrypt(curr.file, key)
          curr.file = file
          curr.status = 'Encrypted'
          await this.upload(file, { pkey, skey })
            .then(async (resp) => {
              console.dir(resp)
              if (!resp.ok) {
                this.handleError(resp.statusText, 'Upload Network Error')
                return
              }
              resp.json.key = key
              scrtData.contents_list.push(JSON.stringify(resp.json))
              scrtData.name_list.push(meta)
              scrtData.pkeys.push(pkey)
              scrtData.skeys.push(skey)
            })
            .catch(err => {
              throw this.handleError(err, 'JACKAL requires adblock to be disabled')
            })

        } else {
          console.log('Already Encrypted')
        }
      }

      if (scrtData.name_list.length) {
        console.log('Gas Estimate for: scrtData')
        console.log(this.estimateGas(JSON.stringify(scrtData)))

        await sessionContract.create_multi_files(scrtData)
          .then(async (resp) => {
            await this.loadDirContents(this.dDir)
            scrtData.pkeys.forEach(pkey => {
              this.afterContractSave(pkey)
            })
            console.log(resp)
            console.log('pushed')
          })
          .catch(err => {
            this.handleError(err, 'Upload push to contract failed')
          })
      }

      if(conflicts.length) {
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
    async readFile(file, mode) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve(reader.result)
        };
        reader.onerror = reject;
        (mode.toLowerCase() === 'buffer') ? reader.readAsArrayBuffer(file) : reader.readAsText(file);
      });
    },
    encrypt(file, aesKey) {
      const encryptedName = CryptoJS.AES.encrypt(file.name, aesKey).toString()
      return this.readFile(file, 'buffer')
        .then(contents => {
          console.dir(contents)
          return new Blob([
            encryptedName,
            '\n',
            CryptoJS.AES.encrypt(CryptoJS.lib.WordArray.create(contents), aesKey).toString()
          ], {endings: 'native'})
        })
        .then(contents => ({
          meta: file.name,
          file: new File([contents], `${this.prettyName(encryptedName.toString())}.jkl`, {type: 'text/plain'})
        }))
        .catch(err => this.handleError(err, 'Encrypt file read failed'))
    },
    decryptString(encStr, key) {
      const decrypted = CryptoJS.AES.decrypt(encStr, key)
      return decrypted.toString(CryptoJS.enc.Utf8)
    },
    decrypt(contents, key) {
      return new Blob([
        this.convertArrayForDecrypt(CryptoJS.AES.decrypt(contents, key))
      ])
    },
    convertArrayForDecrypt(sourceArray) {
      if (!sourceArray.words) {
        console.error("Incompatible Array Conversion!");
        return new Uint8Array(0);
      } else {
        const wordsLength = sourceArray.words.length;
        const u8_array = new Uint8Array(wordsLength << 2);
        let offset = 0;
        for (let i = 0; i < wordsLength; i++) {
          const word = sourceArray.words[i];
          u8_array[offset++] = word >> 24;
          u8_array[offset++] = (word >> 16) & 0xff;
          u8_array[offset++] = (word >> 8) & 0xff;
          u8_array[offset++] = word & 0xff;
        }
        return u8_array;
      }
    },
    afterContractSave(pkey) {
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
    upload(file, cfg) {
      const data = new FormData()
      data.append('upload_file', file)
      data.append('address', this.walletData.address)
      data.append('pkey', cfg.pkey)
      data.append('skey', cfg.skey)

      return fetch(`${this.nodeUrl}/upload`, {
        method: 'POST',
        body: data
      })
        .then(async (resp) => {
          const jsonData = await resp.json()
          return {
            ok: resp.ok,
            statusText: resp.statusText,
            json: jsonData,
            name: file.name
          }
        })
        .catch(err => this.handleError(err, 'File upload failed'))
    },
    download(cid, dataId, name) {
      return fetch(`${this.nodeUrl}/download?cid=${cid}&dataId=${dataId}`)
        .then(resp => resp.blob())
        .then(resp => ({
          file: resp,
          name
        }))
        .catch(err => this.handleError(err, 'File fetch failed'))
    },
    addSingles(files) {
      const toDrop = {
        dataTransfer: {},
        preventDefault: () => {}
      }
      if (files[0].kind === 'file') {
        toDrop.dataTransfer.items = files
      } else {
        toDrop.dataTransfer.files = files
      }
      this.doDrop(toDrop)
    },
    doDrop(e) {
      console.log('File(s) dropped');
      e.preventDefault();
      this.hoverOpacity = '';

      if (e.dataTransfer.items) {
        this.pendQueue.push(...[...e.dataTransfer.items]
          .filter(file => file.kind === 'file')
          .map(file => ({
            file: file.getAsFile(),
            name: file.getAsFile().name,
            status: 'Queued',
          })))
      } else {
        this.pendQueue.push(...[...e.dataTransfer.files]
          .map(file => ({
            file: file,
            name: file.name,
            status: 'Queued',
          })))
      }
      this.pendQueue = this.pendQueue.filter(file => file.status == 'Queued')
    },
    doDragover(e) {
      this.hoverOpacity = .7;
      e.preventDefault();
    },
    async setVk(exists) {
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
        .catch(err => this.handleError(err, 'Set viewing key failed'))
    },
    async verifyVk() {
      return await this.contract.get_big_tree('/')
        .then(resp => {
          console.dir(resp)
          return true
        })
        .catch(() => {
          console.warn('Viewing key verification failed')
          return false
        })
    },
    async processVk() {
      const key = this.viewingKey()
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
    viewingKey() {
      return viewingKeyManager.get(this.contract.at)
    },
    async initAddress() {
      await this.contract.get_folder_contents('/')
        .then(async () => {
          console.log('Already Init')
          await this.contract.get_folder_contents('/alpha/')
            .then(() => console.log('/alpha/ Exists'))
            .catch(() => {
              console.log('/alpha/ Not Found')
              this.contract.create_folder({name: 'alpha', path: '/'})
                .then(resp => console.dir(resp))
                .catch(err => this.handleError(err, 'Re-init alpha folder creation failed'))
          })
        })
        .catch(() => {
          console.log('Init Needed')
          this.contract.init_address()
            .then(resp => {
              this.contract.create_folder({name: 'alpha', path: '/'})
                .then(resp => console.dir(resp))
                .catch(err => this.handleError(err, 'Init alpha folder creation failed'))
              console.dir(resp)
            })
            .catch(err => this.handleError(err, 'Init failed'))
        })
    },
    async loadDirContents(dir) {
      await this.contract.get_folder_contents(dir)
        .then(async (resp) => {
          await Promise.all(resp.files.map(async (file) => {
            const name = file.replace(this.walletData.address, '')
            return await this.contract.get_file(name)
              .then(data => {
                return {
                  ...JSON.parse(data.file.contents),
                  name: data.file.name,
                  skey: data.file.skey,
                  pkey: data.file.pkey
                }
              })
              .catch(err => this.handleError(err, 'Get file list failed'))
          }))
            .then(arr => this.dirContents = arr)
            .catch(err => this.handleError(err, 'Get file list Promise failed'))
        })
        .catch(err => this.handleError(err, 'Get folder contents failed'))
    },
    accountSetup: async function () {
      this.myKeplr = await getKeplr()
        .catch(err => this.handleError(err, 'Get Keplr failed'))

      await this.myKeplr.experimentalSuggestChain(testnetConfig)
      this.nodes = await this.getAndParseNodes()

      await retry(bootstrap, 3, 500)
        .catch(err => this.handleError(err, 'Bootstrap attempts failed'))

      this.chainId = await getClient().getChainId()
        .catch(err => this.handleError(err, 'Get chain id failed'))
      console.log(`Chain ID: ${this.chainId}`)

      const fullResp = await this.myKeplr.getKey(this.chainId)
        .catch(err => this.handleError(err, 'Get key failed'))

      this.walletData.name = fullResp.name
      this.walletData.address = fullResp.bech32Address

      await this.processVk()
      await this.initAddress()
      await this.loadDirContents(this.dDir)

      await this.updateBalance()

      if (!this.dirContents.length) {
        Swal.fire(
          'Welcome to Jackal Alpha UI',
          [
            'This is a drag-and-drop interface! No need to select files!',
            'If nothing happens when you click upload, make sure you have files in the queue!',
            'Click file names after uploading to download the files!',
            'Single-file deletion is not supported yet, this is not a bug!',
            'Hard Reset requires approving 2 transactions. This is not a bug!',
          ].join('<br />'),
          'info'
        )
      }
      this.loading = false
    },
    updateBalance() {
      return useBank().getBalance(this.walletData.address)
        .then(allBalances => {
          const rawBalance = allBalances.result.filter(tkn => tkn.denom == 'uscrt')[0].amount
          this.walletData.balance = coinConvert(rawBalance, 6, 'human')
        })
        .catch(err => this.handleError(err, 'Get balance failed'))
    },
    estimateGas(str) {
      // console.log(str.length)
      const based = Buffer.from(str, 'utf8').toString('base64')
      // console.log(based.length)
      // const based = btoa(str)
      return 2000 + (30 * based.length)
    },
    getAndParseNodes() {
      return this.contract.get_node_list()
        .then(resp => Buffer.from(resp.data, 'base64').toString('utf8'))
        .then(str => JSON.parse(str))
        .then(nodes => {
          console.log('Discovered Nodes:')
          console.dir(nodes)
          return nodes
        })
        .catch(err => this.handleError(err, 'Node fetch failed'))
    },
    mkDir(whoAmI) {
      return {
        whoAmI,
        dirChildren: [],
        fileChildren: []
      }
    },
    handleError(err, msg) {
      console.error(err)
      Swal.fire(
        'Critical Error',
        msg,
        'error'
      )
      this.processing = false
    },
    dead: () => {
      // "rpc error: code = Unauthenticated desc = encrypted: {"unauthorized":{}}: query contract failed (HTTP 500)"
    }
  },
  computed: {
    blocklist() {
      return this.dirContents.map(file => file.name)
    },
    nodeUrl() {
      // Add ranking logic here
      // const workingNodes = this.nodes.sort()
      // map blah blah
      return `https://${this.nodes[0]}`
      // return 'https://node.marstonconnell.xyz'
      // return 'http://localhost'
    },
    contract() {
      console.log(this.jklContract)
      return createContract({
        id: this.jklName,
        at: this.jklContract,
        definition: {
          queries: {
            get_file: (ctx, filePath) => {
              return {get_file: {address: ctx.address, behalf: ctx.address, key: this.viewingKey(), path: filePath}};
            },
            get_folder_contents: (ctx, dirPath) => {
              return {get_folder_contents: {address: ctx.address, behalf: ctx.address, key: this.viewingKey(), path: dirPath}};
            },
            get_big_tree: (ctx, dirPath) => {
              return {get_big_tree: {address: ctx.address, behalf: ctx.address, key: this.viewingKey(), path: dirPath}};
            },
            get_node_list() {
              return { get_node_list: { size: 20 } };
            },
          },
          messages: {
            init_address() {
              const handleMsg = { init_address: {} };
              return { handleMsg };
            },
            create_file(ctx, details) {
              const handleMsg = { create_file: details };
              return { handleMsg };
            },
            create_multi_files(ctx, details) {
              const handleMsg = { create_multi_files: details };
              return { handleMsg };
            },
            remove_file(ctx, details) {
              const handleMsg = { remove_file: details };
              return { handleMsg };
            },
            move_file(ctx, details) {
              const handleMsg = { move_file: details };
              return { handleMsg };
            },
            create_folder(ctx, details) {
              const handleMsg = { create_folder: details };
              return { handleMsg };
            },
            remove_folder(ctx, details) {
              const handleMsg = { remove_folder: details };
              return { handleMsg };
            },
            move_folder(ctx, details) {
              const handleMsg = { move_folder: details };
              return { handleMsg };
            },
            create_viewing_key(ctx) {
              const handleMsg = { create_viewing_key: { entropy: ctx.entropy, padding: ctx.padding, behalf: ctx.address } };
              return { handleMsg };
            }
          },
        },
      })
    }
  },
  mounted() {
    this.accountSetup()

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
