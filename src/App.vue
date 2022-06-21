<template>
  <div id="prod" :class="!this.leftMenuActive && 'no-left-menu'">
    <LeftMenu :current="currPath" v-on:toggleMenu="toggleLeftMenu"/>
    <router-view />
    <RightMenu />
  </div>
</template>

<script lang="ts">
import { mapGetters, mapMutations, useStore } from 'vuex'

import { Options, Vue } from 'vue-class-component'
import LeftMenu from '@/components/LeftMenu.vue'
import RightMenu from '@/components/RightMenu.vue'
import Test from '@/components/test.vue'
import { bootstrap, getClient, getKeplr, refContract, viewingKeyManager } from '@stakeordie/griptape.js'
import { readFile, retry, testnetConfig } from '@/helpers/util'
import { updateScrtBalance } from '@/helpers/money'
import { fetchFile } from '@/helpers/fetch'
import { genContract } from '@/helpers/contract'
import { useRoute } from 'vue-router'

@Options({
  components: {
    LeftMenu,
    RightMenu,
    Test
  },
  data: () => ({
    store: null,
    betaVersion: '6_7_23.2',
    leftMenuActive: true
  }),
  methods: {
    ...mapMutations([
      'updateKeplr',
      'updateChainId',
      'updateName',
      'updateAddress',
      'updateJackalContractName',
      'updateJackalContractAddress',
      'updateJackalContract',
      'updateCurrentFolders',
      'updateCurrentFiles',
      'updateActiveDir',
      'updateNodeUrl'
    ]),
    viewingKey () {
      return viewingKeyManager.get(this.getJackalContractAddress)
    },
    async setVk (exists: boolean) {
      const refCon: any = refContract(this.getJackalContract.id)
      await refCon.create_viewing_key()
        .then((resp: any) => {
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
      return await this.getJackalContract.get_contents(this.viewingKey(), `${this.getAddress}/`)
        .then((resp: any) => {
          console.dir(resp)
          return true
        })
        .catch(() => {
          console.warn('Viewing key verification failed')
          return false
        })
    },
    async processVk (key: any) {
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
    async loadDirContents (dirPath: string) {
      await this.getJackalContract.get_contents(this.viewingKey(), `${this.getAddress}${dirPath}/`)
        .then(async (resp: any) => {
          console.dir(resp.file)
          const s = resp.file.contents
          const js = JSON.parse(s)
          const record = {
            ...js,
            name: 'fetchedDirectory'
          }

          await fetchFile(record, this.getNodeUrl)
            .then(async (resp) => {
              // console.log(resp.data)
              // @ts-ignore
              const read: any = await readFile(resp.data, 'text')
              console.log(read)
              const workingData = JSON.parse(read)
              const dirs = workingData.dirChildren
                .map((item: any) => ({
                  name: item.replace(/\/+$/, '').split('/').pop(),
                  path: item.replace(this.addressBase, '')
                })) || []
              const files = workingData.fileChildren
                .map((item: any) => {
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
    async initPackage () {
      const kep = await getKeplr()
        .catch(err => this.handleError(err, 'Get Keplr failed'))
      this.updateKeplr(kep)

      await kep.experimentalSuggestChain(testnetConfig)

      await retry(bootstrap, 3, 500)

      const id = await getClient().getChainId()
      this.updateChainId(id)

      const sesh = await kep.getKey(id)
      this.updateName(sesh.name)
      this.updateAddress(sesh.bech32Address)
      console.log('HEREEREEEEE', sesh.bech32Address)
      updateScrtBalance(this.store)

      const name = 'beta1'
      const address = 'secret1xw62a8huqwrcd6j0ha9avjj60dtt5me3qkuqm2'
      this.updateJackalContractName(name)
      this.updateJackalContractAddress(address)
      this.updateJackalContract(genContract(name, address))

      const dir = '/beta'
      this.updateActiveDir(dir)
      this.loadDirContents(dir)

      await this.updateNodeUrl(JSON.parse(Buffer.from((await this.contract.get_node_list(1)).data, 'base64').toString('utf8'))[0])
    },
    handleError (err: any, msg: string) {
      console.warn(msg)
      console.error(err)
    },
    toggleLeftMenu () {
      this.leftMenuActive = !this.leftMenuActive
    }
  },
  computed: {
    ...mapGetters([
      'getJackalContract',
      'getJackalContractName',
      'getJackalContractAddress'
    ]),
    contract () {
      return genContract(this.getJackalContractName, this.getJackalContractAddress)
    },
    currPath () {
      return useRoute().path || '/'
    }
  },
  async mounted () {
    await this.initPackage()
    this.store = useStore()
  }
})
export default class App extends Vue {}
</script>

<style lang="scss">
html body {
  margin: 0;
  padding: 0;
}

@font-face {
  font-family: "Poppins";
  src: local("Poppins"),
   url(./assets/fonts/Poppins/Poppins-Regular.ttf) format("truetype");
}

@font-face {
  font-family: "PoppinsSemi";
  src: local("PoppinsSemi"),
   url(./assets/fonts/Poppins/Poppins-Medium.ttf) format("truetype");
}

#prod {
  font-family: Poppins;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  background: #040D21;
  height: 100vh;
  width: 100vw;
  color: #C0C5CE;

  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;

  display: grid;
  grid-template-columns: 258px 1fr 352px;
  overflow-x: hidden;
  overflow-y:hidden;
  height: 100vh;
}

.no-left-menu{
  grid-template-columns: min-content 1fr 352px !important;
}

button {
  font-family: PoppinsSemi;
  font-size: medium;
  cursor: pointer;
}
</style>
