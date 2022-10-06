<template>
  <div id="prod" :class="!this.leftMenuActive && 'no-left-menu'">
    <ProgressLinear v-if="getLoadingStatus"/>
    <LeftMenu :current="currPath" v-on:toggleMenu="toggleLeftMenu"/>
    <router-view />
    <RightMenu v-on:notification="notificationEventListener"/>
    <NotificationModule v-if="showNotification" :message="notification.message" :error="notification.error" />
  </div>
</template>

<script lang="ts">
import { mapGetters, mapMutations } from 'vuex'

import { Options, Vue } from 'vue-class-component'
import LeftMenu from '@/components/LeftMenu.vue'
import RightMenu from '@/components/RightMenu.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'
import NotificationModule from '@/components/NotificationModule.vue'

// import { bootstrap, getClient, getKeplr } from '@stakeordie/griptape.js'
// import { retry, testnetConfig, loadDirContents } from '@/helpers/util'
// import { updateBalance } from '@/helpers/money'
// import { genContract } from '@/helpers/contract'
import { useRoute } from 'vue-router'
import { Window as KeplrWindow } from '@keplr-wallet/types'
import { FolderHandler } from 'jackal.js'

import INotificationEvent from '@/interfaces/INotificationEvent'

window.addEventListener('keplr_keystorechange', () => {
  console.log('Key store in Keplr is changed. Refreshing...')
  window.location.reload()
})

declare global {
  interface Window extends KeplrWindow {
    xxx?: null
  }
}

@Options({
  components: {
    LeftMenu,
    RightMenu,
    ProgressLinear,
    NotificationModule
  },
  data: () => ({
    notification: {
      message: 'placeholder',
      error: false
    },
    showNotification: false,
    store: null,
    betaVersion: '6_7_23.2',
    leftMenuActive: true
  }),
  methods: {
    ...mapMutations([
      'bootWallet',
      'bootFileIo',
      'bootRnsHandler',
      'loadFolder',
      'initAccount',
      // old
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
    async initPackage () {
      if (!window.keplr) {
        await this.notificationEventListener({ message: 'Keplr must be installed!', error: true })
        throw new Error('Keplr must be installed!')
      }

      // todo - remove after testnet
      // todo - update to jackal testnet
      // await window.keplr.experimentalSuggestChain(testnetConfig)

      await this.bootWallet({queryAddr: '', txAddr: ''})
      await this.bootFileIo(this.getFullWallet)
      await this.bootRnsHandler(this.getFullWallet)

      if (!this.getFileIo) throw new Error()
      if (!this.getRnsHandler) throw new Error()

      if (!this.getInitStatus) {
        alert('New Account Detected, please click ok to initialize the account')
        await this.initAccount()
        const tmp = this.getRnsHandler.findExistingNames()
        let primary = ''
        if (tmp.length > 1) {
          alert('you need to select a primary rns name! (todo)')
        } else {
          primary = tmp[0]
        }
        await this.getFileIo.generateInitialDirs(primary)
      }


      // todo - update with store
      // await updateBalance(this.getAddress)

      // todo - finish this logic
      // hex/hash('' + 'Home') === 'c9d27c790456538b28f920a177b100592a3f16b8266dc91b93a94eff9e8f8019'
      const homePath = 'c9d27c790456538b28f920a177b100592a3f16b8266dc91b93a94eff9e8f8019'
      this.loadFolder(await this.getFileIo.downloadFile(homePath, this.getHexAddress, true))

      // const kep = await getKeplr()
      //   .catch(err => this.handleError(err, 'Get Keplr failed'))
      // this.updateKeplr(kep)
      //
      // await kep.experimentalSuggestChain(testnetConfig)
      //
      // await retry(bootstrap, 3, 500)
      //
      // const id = await getClient().getChainId()
      // this.updateChainId(id)
      //
      // const sesh = await kep.getKey(id)
      // this.updateName(sesh.name)
      // this.updateAddress(sesh.bech32Address)
      // updateBalance(sesh.bech32Address)

      // deployed on June 28, 2022
      // const name = 'open beta'
      // const address = 'secret1w8yaerpg06n8u7dp4x4gs0z8k45fqfvxkcntg7'

      // deployed on Jul 20, 2022
      // const name = 'public beta'
      // const address = 'secret1ff8s3gfa9pzmqxn49qjclktnsgaeg5j5gf7jwj'

      // deployed on Aug 1, 2022
      // const name = 'public beta2'
      // const address = 'secret1zsrea2tv8u2x9flhngcye59vqwkf5jw7ydeqyd'

      // this.updateJackalContractName(name)
      // this.updateJackalContractAddress(address)
      // this.updateJackalContract(genContract(name, address))
      //
      // const dir = '/beta'
      // this.updateActiveDir(dir)

      // await this.updateNodeUrl(JSON.parse(Buffer.from((await this.contract.get_node_list(1)).data, 'base64').toString('utf8'))[0])
      // hard code node url value because new contract doesnt have any registered node
      // await this.updateNodeUrl('jackal.squirrellogic.com')
    },
    handleError (err: any, msg: string) {
      console.warn(msg)
      console.error(err)
    },
    toggleLeftMenu () {
      this.leftMenuActive = !this.leftMenuActive
    },
    async notificationEventListener (data: INotificationEvent) {
      this.showNotification = true
      this.notification = data

      // wait 5sec before unmounting NotificationModule
      await new Promise(resolve => setTimeout(resolve, 5000))
      this.showNotification = false
    }
  },
  computed: {
    ...mapGetters([
      'getFullWallet',
      'getFileIo',
      'getRnsHandler',
      'getAddress',
      'getInitStatus',
      'getHexAddress',
      // old
      'getJackalContract',
      'getJackalContractName',
      'getJackalContractAddress',
      'getLoadingStatus'
    ]),
    contract () {
      // return genContract(this.getJackalContractName, this.getJackalContractAddress)
    },
    currPath () {
      return useRoute().path || '/'
    }
  },
  async mounted () {
    await this.initPackage()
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
