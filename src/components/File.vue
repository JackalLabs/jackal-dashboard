<template>
  <div class="file">
    <div @click="downloadFile" class="svg">
      <component :is="svg[ident]" />
    </div>
    <div @click="downloadFile" class="filtext file-name">{{name}}</div>
    <div class="filtext file-file-count">{{ident == null ? "" : ident.toUpperCase() + " File"}}</div>
    <div class="filtext file-file-count">{{size + " MB"}}</div>
    <div class="dropdown-container" @mouseenter="toggleDropDown(true)" @mouseleave="toggleDropDown(false)">
      <component class="optionIcon" :is="svg.optionsIcon"/>
      <transition name="fade" appear>
        <Dropdown
          class="dropdown" :items="dropDownItems" v-on="{downloadFile, share, getLink, deleteFile, tag}" v-if="isOpen"/>
      </transition>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import PdfIconSvg from '@/assets/svg/icons/pdf.vue'
import TxtIconSvg from '@/assets/svg/icons/txt.vue'
import ImgIconSvg from '@/assets/svg/icons/img.vue'
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import DocIconSvg from '@/assets/svg/icons/doc.vue'
import Mp4IconSvg from '@/assets/svg/icons/mp4.vue'
import ZipIcon from '@/assets/svg/ZipIcon.vue'
import Dropdown from '@/components/DropDown.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import DeleteIcon from '@/assets/svg/DeleteIcon.vue'
import DownloadIcon from '@/assets/svg/DownloadIcon.vue'
import GetLinkIcon from '@/assets/svg/GetLinkIcon.vue'
import ShareIcon from '@/assets/svg/ShareIcon.vue'

import { mapGetters, mapMutations } from 'vuex'
import { fetchFile } from '@/helpers/fetch'
import { viewingKeyManager } from '@stakeordie/griptape.js'
import { getSaveDirData, loadDirContents } from '@/helpers/util'
import { SigningCosmWasmClient } from 'secretjs'

@Options({
  props: {
    ident: String,
    name: String,
    size: String,
    filePath: String,
    url: String
  },
  components: {
    Dropdown
  },
  data: () => ({
    isOpen: false,
    svg: {
      pdf: PdfIconSvg,
      txt: TxtIconSvg,
      jpg: ImgIconSvg,
      png: ImgIconSvg,
      svg: ImgIconSvg,
      jpeg: ImgIconSvg,
      mp4: Mp4IconSvg,
      html: DocIconSvg,
      sh: DocIconSvg,
      optionsIcon: OptionsIcon,
      zip: ZipIcon
    },
    dropDownItems: [
      {
        svg: ShareIcon,
        name: 'Share',
        action: 'share'
      },
      {
        svg: GetLinkIcon,
        name: 'Get link',
        action: 'getLink'
      },
      {
        svg: DownloadIcon,
        name: 'Download',
        action: 'downloadFile'
      },
      {
        svg: DeleteIcon,
        name: 'Delete',
        action: 'deleteFile'
      },
      {
        svg: TaggedIcon,
        name: 'Tag',
        action: 'tag'
      }
    ]
  }),
  methods: {
    ...mapMutations([
      'updateLoadingStatus'
    ]),
    async downloadFile () {
      const res = await this.getJackalContract.get_contents(this.viewingKey(), this.getAddress + this.getActiveDir + '/' + this.name)
      const f = JSON.parse(res.file.contents)
      const file = await fetchFile(f, this.url)
      const aTag = document.createElement('a')
      // @ts-ignore
      aTag.href = URL.createObjectURL(file.data)
      // @ts-ignore
      aTag.download = file.name
      aTag.target = '_blank'
      aTag.click()
    },
    viewingKey () {
      return viewingKeyManager.get(this.getJackalContract.at)
    },
    toggleDropDown (status: boolean) {
      this.isOpen = status
    },
    share () {
      //  !todo
      console.log('share')
    },
    getLink () {
      //  !todo
      console.log('getLink')
    },
    async deleteFile () {
      this.updateLoadingStatus(true)
      const currentDir = this.getCurrentDir
      const fileToRemove = this.filePath

      // Filter out fileToRemove to remove from currentDir
      currentDir.fileChildren = currentDir.fileChildren.filter((e: any) => e !== fileToRemove)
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
      const removeMsg = { remove: { path: fileToRemove } }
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
    },
    tag () {
      //  !todo
      console.log('tag')
    }
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getActiveDir',
      'getCurrentDir',
      'getCurrentFolders',
      'getCurrentFiles',
      'getJackalContract',
      'getChainId',
      'getJackalContractAddress'
    ])
  }
})
export default class File extends Vue { }
</script>

<style scoped lang="scss">
.file {
  box-sizing: border-box;
    height: 80px;
    width: 100%;
    display: inline-grid;
    cursor: pointer;
    grid-template-columns: 80px auto 130px 100px 100px;
    padding-right: 12px;
    border-radius: 12px;
    border-style: solid;
    border-width: 1px;
    border-color: rgba(0, 0, 0, 0);
}

.file:hover {
    background-color: #0B152C;
    border-style: solid;
    border-width: 1px;
    border-color: #172138;
    color: white;
}

.file:hover > .ftext {
  color: #E6E6E6;
}

.svg{
    display: flex;
    width: 100%;
    height: 100%;
    align-items: center;
}

.file > .svg > svg {
    height: 60%;
    width: 100%;
    aspect-ratio: 1/1;
}

.file-name {
  padding-left: 1rem;
  padding-right: 3rem;
}

.filtext {
    cursor: pointer;
    display: flex;
    align-items: center;
    overflow-wrap: 'break-word';
    word-wrap: break-word;
    word-break: break-all;

}

.file-file-count  {
    color: #757B87;
}
.optionIcon:hover {
  fill: rgba(255, 255, 255, 0.5);
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 8px;
}
.dropdown-container{
  position: relative;
  display: flex;
  align-items: center;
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
</style>
