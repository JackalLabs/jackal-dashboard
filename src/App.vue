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
import Test from '@/components/test.vue'
import ProgressLinear from '@/components/ProgressLinear.vue'
import NotificationModule from '@/components/NotificationModule.vue'

import { bootstrap, getClient, getKeplr } from '@stakeordie/griptape.js'
import { retry, testnetConfig, loadDirContents } from '@/helpers/util'
import { updateBalance } from '@/helpers/money'
import { genContract } from '@/helpers/contract'
import { useRoute } from 'vue-router'

@Options({
  components: {
    LeftMenu,
    RightMenu,
    ProgressLinear,
    Test,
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
      updateBalance(sesh.bech32Address)

      // deployed on June 28, 2022
      // const name = 'open beta'
      // const address = 'secret1w8yaerpg06n8u7dp4x4gs0z8k45fqfvxkcntg7'

      // deployed on Jul 20, 2022
      // const name = 'public beta'
      // const address = 'secret1ff8s3gfa9pzmqxn49qjclktnsgaeg5j5gf7jwj'

      // deployed on Aug 1, 2022
      const name = 'public beta2'
      const address = 'secret1zsrea2tv8u2x9flhngcye59vqwkf5jw7ydeqyd'

      this.updateJackalContractName(name)
      this.updateJackalContractAddress(address)
      this.updateJackalContract(genContract(name, address))

      const dir = '/beta'
      this.updateActiveDir(dir)

      // await this.updateNodeUrl(JSON.parse(Buffer.from((await this.contract.get_node_list(1)).data, 'base64').toString('utf8'))[0])
      // hard code node url value because new contract doesnt have any registered node
      await this.updateNodeUrl('jackal.squirrellogic.com')
    },
    handleError (err: any, msg: string) {
      console.warn(msg)
      console.error(err)
    },
    toggleLeftMenu () {
      this.leftMenuActive = !this.leftMenuActive
    },
    async notificationEventListener (data: any) {
      this.showNotification = true
      const { message, error } = data
      this.notification = {
        message: message,
        error: error
      }

      // wait 5sec before unmounting NotificationModule
      await new Promise(resolve => setTimeout(resolve, 5000))
      this.showNotification = false
    }
  },
  computed: {
    ...mapGetters([
      'getJackalContract',
      'getJackalContractName',
      'getJackalContractAddress',
      'getLoadingStatus'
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
  }
})
export default class App extends Vue {}
</script>

<style lang="scss">
html body {
  margin: 0;
  padding: 0;
}

:root {
  --app-background-color: #040D21;
  --app-text-color: #C0C5CE;
  --governance-staking-text-color: #FFFFFF;
  --rightmenu-contents-background-color: #0B152C;
  --rightmenu-wallet-background-color: #0B152C;
  --rightmenu-wallet-border: 2px solid #19202E;
  --rightmenu-dropzone-background-color: #040D21;
}

[curr-mode='light'] {
  --app-background-color: #FFFFFF;
  --app-text-color: #040D21;
  --governance-staking-text-color: #040D21;
  --rightmenu-contents-background-color: #F6F7FB;
  --rightmenu-wallet-background-color: #FFFFFF;
  --rightmenu-wallet-border: 2px solid #F6F7FB;
  --rightmenu-dropzone-background-color: #ECF4F8;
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

  background: var(--app-background-color);
  transition: 0.3s;
  height: 100vh;
  width: 100vw;
  color: var( --app-text-color);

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

// component specific styles
  // should be kept in app.vue or component vue files?
.staking-active {
  color: var(--governance-staking-text-color);
  transition: 0.3s;
}

.right-menu > .contents > * {
  background: var(--rightmenu-contents-background-color);
  color: var(--app-text-color);
  transition: 0.3s;
}

#app-wallet {
  background: var(--rightmenu-wallet-background-color);
  border: var(--rightmenu-wallet-border);
  color: var(--app-text-color);
}

.dropzone {
  background: var(--rightmenu-dropzone-background-color);
  transition: 0.3s;
}

.primary-btn {
  border: 1px solid var(--rightmenu-dropzone-background-color);
  transition: border 0.3s;
}

.primary-btn:hover {
  background: var(--rightmenu-wallet-background-color);
  color: var(--governance-staking-text-color);
}

.breadcrumbs, .settings {
  background: var(--rightmenu-wallet-background-color) !important;
  color: var(--app-text-color) !important;
  border: 1px solid var(--rightmenu-dropzone-background-color) !important;
  transition: 0.3s;
}
</style>
