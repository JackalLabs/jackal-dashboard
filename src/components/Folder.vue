<template>
  <div
    class="folder"
    tabindex="0"
    @contextmenu.prevent="toggleDropDown(true)"
    @focusout="toggleDropDown(false)"
  >
    <div
      class="folder-svg"
      @click="selectFolder"
    >
      <component :is="svg['folder']" />
    </div>
    <div class="ftext folder-name">{{name}}</div>
    <div class="dropdown-container" v-if="dropDownActive" >
      <transition name="fade" appear>
        <Dropdown
          :items="dropDownItems"
          :folder="folder"
          v-on="{deleteFolder}"
          />
      </transition>
    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import GrabFileIcon from '@/components/GrabFileIcon'
import Dropdown from '@/components/DropDown.vue'

import PdfIconSvg from '@/assets/svg/icons/pdf'
import TxtIconSvg from '@/assets/svg/icons/txt'
import ZipIcon from '@/assets/svg/ZipIcon.vue'
import FolderIcon from '@/assets/svg/FolderIcon'

import { mapMutations, mapGetters } from 'vuex'
import { loadDirContents, getSaveDirData } from '@/helpers/util'
import { SigningCosmWasmClient } from 'secretjs'

@Options({
  components: {
    GrabFileIcon,
    Dropdown
  },
  props: {
    name: String,
    path: String
  },
  data: () => ({
    dropDownActive: false,
    dropDownItems: [
      {
        name: 'Delete Folder',
        action: 'deleteFolder'
      }
    ],
    svg: {
      folder: FolderIcon,
      pdf: PdfIconSvg,
      txt: TxtIconSvg,
      zip: ZipIcon
    },
    folder: true
  }),
  methods: {
    ...mapMutations([
      'updateCurrentFolders',
      'updateCurrentFiles',
      'updateActiveDir',
      'updateLoadingStatus'
    ]),
    async selectFolder () {
      if (this.path) {
        const e = this.path.replace(/\/+/g, '/')
        // Set loading and refresh the folder section
        this.loading = true
        this.updateLoadingStatus(true)
        this.updateCurrentFiles([])
        this.updateCurrentFolders([])
        const folder = e.slice(0, -1)
        this.updateActiveDir(folder)
        await loadDirContents(folder)
        this.loading = false
        this.updateLoadingStatus(false)
      }
    },
    toggleDropDown (status) {
      this.dropDownActive = status
    },
    async deleteFolder () {
      this.updateLoadingStatus(true)
      const currentDir = this.getCurrentDir
      const folderToRemove = this.getAddress + this.path

      // Filter out folderToRemove to remove from currentDir
      currentDir.dirChildren = currentDir.dirChildren.filter(e => e !== folderToRemove)
      // Get currentDir data to upload to contract
      const scrtData = await getSaveDirData(currentDir)

      // Calling the Contract
      // @ts-ignore
      const offlineSigner = window.getOfflineSigner(this.getChainId)
      // @ts-ignore
      const enigmaUtils = window.getEnigmaUtils(this.getChainId)
      const accounts = await offlineSigner.getAccounts()

      const secretjs = new SigningCosmWasmClient(
        'https://testnet-api.roninventures.io',
        accounts[0].address,
        offlineSigner,
        enigmaUtils
      )
      const contractAddress = this.getJackalContractAddress
      const removeMsg = { remove: { path: folderToRemove } }
      const createMsg = { create: scrtData }
      await secretjs.multiExecute(
        [
          {
            contractAddress,
            handleMsg: removeMsg
          },
          {
            contractAddress,
            handleMsg: createMsg
          }
        ]
      )
      // Refresh page
      await loadDirContents(this.getActiveDir)
      this.updateLoadingStatus(false)
    }
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getCurrentDir',
      'getJackalContract',
      'getActiveDir',
      'getChainId',
      'getJackalContractAddress'
    ])
  }
})
export default class Folder extends Vue { }
</script>

<style scoped lang="scss">

    .folder {
        width: 140px;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .folder-icon{
      border-radius: 10px;
      padding: 20px;
      padding-right: 38px;
      background: rgba(33, 187, 186, 0.2);
    }
    .folder-svg {
        display: flex;
        align-items: center;
        border-radius: 10px;
        height: 100px;
        cursor: pointer;

    }

    .folder > .folder-svg > svg {
        margin-top: auto;
        margin-bottom: auto;
        height: 60%;
        width: 100%;
        aspect-ratio: 1/1;
    }

    .ftext {
        cursor: pointer;

    }

    .folder:hover .folder-icon{
      opacity: 0.8;
    }

    .folder-name {
        text-align: center;
        margin-top: 7px;
    }

    .folder-file-count  {
        color: #757B87;
    }

    // Dropdown
  .dropdown-container {
    position: relative;
    display: flex;
    align-items: center;
    left: 25px;
    top: -90px;
  }
  .dropdown-container:hover{
    cursor: pointer;
  }

  .fade-enter-active {
  transition: all 0.3s ease-out;
  }
  .fade-leave-active {
      transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
  }
  .fade-enter-from,
  .fade-leave-to {
    transform: translateY(-20px);
    opacity: 0;
  }

.placeholder .folder-icon {
  opacity: 0.2;
  border: 0.5px dashed;
  transition: all 0.1s ease-out;
}
.placeholder:hover .folder-icon {
  opacity: 0.8;
}

</style>
