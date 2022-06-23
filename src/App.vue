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
import { bootstrap, getClient, getKeplr } from '@stakeordie/griptape.js'
import { retry, testnetConfig, loadDirContents } from '@/helpers/util'
import { updateBalance } from '@/helpers/money'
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
      updateBalance(sesh.bech32Address).then(
        res => {
          console.log('==>>>>>', res)
        }
      )

      const name = 'beta1'
      const address = 'secret1xw62a8huqwrcd6j0ha9avjj60dtt5me3qkuqm2'
      this.updateJackalContractName(name)
      this.updateJackalContractAddress(address)
      this.updateJackalContract(genContract(name, address))

      const dir = '/beta'
      this.updateActiveDir(dir)
      loadDirContents(dir)

      await this.updateNodeUrl(JSON.parse(Buffer.from((await this.contract.get_node_list(1)).data, 'base64').toString('utf8'))[0])
    },
    handleError (err: any, msg: string) {
      console.warn(msg)
      console.error(err)
    },
    toggleLeftMenu () {
      this.leftMenuActive = !this.leftMenuActive
    },
    testBoi () {
      console.log('testBoi clicked')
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
