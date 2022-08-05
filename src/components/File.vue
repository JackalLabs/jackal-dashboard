<template>
  <div class="file">
    <div
      class="svg"
      tabindex="0"
      @click="previewFile(true)"
      @focusout="previewFile(false)"
      @keydown.esc="previewFile(false)"
    >
      <component :is="svg[ident.split('/')[1]] || svg.fallback" />
      <span class="tooltiptext">Click to preview</span>
    </div>
    <div @click="downloadFile" class="filtext file-name">{{name}}</div>
    <div class="filtext file-file-count">{{!ident ? "" : ident.split('/')[1].toUpperCase() + " File"}}</div>
    <div class="filtext file-file-count" style="font-size: 12px;">{{formatFileSize(size)}}</div>

    <!-- Dropdown -->
    <div class="dropdown-container" @mouseenter="toggleDropDown(true)" @mouseleave="toggleDropDown(false)">
      <component class="optionIcon" :is="svg.optionsIcon"/>
      <transition name="fade" appear>
        <Dropdown
          class="dropdown" :items="dropDownItems" v-on="{downloadFile, share, getLink, deleteFile, tag}" v-if="isOpen"/>
      </transition>
    </div>
    <!-- Dropdown -->

    <!-- Permission Popup -->
    <div class="popup" v-if="permissionPopup" >
      <div class="popup-content" tabindex="0" @keydown.esc="togglePermissionPopUp(false)" ref="popupContent" >
        <p class="close-popup" @click="togglePermissionPopUp(false)">x</p>
        <p class="sharing-file-name">Share "{{ name }}"</p>
        <div class="allow-section">
          <p>Enter an address you are sharing this with: </p>
          <input
            tabindex="0"
            @keydown.esc="togglePermissionPopUp(false)"
            ref="addressInput"
            placeholder="secret1..."
            @keydown.enter="shareBtnClick"
          >
          <button @click="shareBtnClick">Share</button>
        </div>
        <div class="disallow-section" v-if="allowReadList.length > 0">
          <p>This file is currently being shared with: </p>
          <div class="recipient" v-for="(address, index) in allowReadList" :key="index" >
              <p style="font-size: 12px;"> {{address}} </p>
                <button class= "unshareBtn" style="color: red;" @click="unshare(address)">unshare</button>
          </div>
        </div>
      </div>
    </div>
    <!-- Permission Popup -->

    <!-- Preview Popup -->
    <div v-if="previewImg || previewFileSrc" class="preview-container">
      <img v-if="previewImg" v-bind:src="previewImg">
      <iframe
        v-if="previewFileSrc"
        v-bind:src="previewFileSrc"
        frameborder="0"
        height="100%"
        width="80%"
      />
    </div>
    <!-- Preview Popup -->

  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import PdfIconSvg from '@/assets/svg/icons/pdf.vue'
import TxtIconSvg from '@/assets/svg/icons/txt.vue'
import ImgIconSvg from '@/assets/svg/icons/img.vue'
import GIFIconSvg from '@/assets/svg/icons/gif.vue'
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import DocIconSvg from '@/assets/svg/icons/doc.vue'
import Mp4IconSvg from '@/assets/svg/icons/mp4.vue'
import FallBackIcon from '@/assets/svg/icons/fallback.vue'
import ZipIcon from '@/assets/svg/ZipIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import DeleteIcon from '@/assets/svg/DeleteIcon.vue'
import DownloadIcon from '@/assets/svg/DownloadIcon.vue'
import GetLinkIcon from '@/assets/svg/GetLinkIcon.vue'
import ShareIcon from '@/assets/svg/ShareIcon.vue'

import Dropdown from '@/components/DropDown.vue'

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
    allowReadList: [],
    permissionPopup: false,
    previewImg: '',
    previewFileSrc: '',
    isOpen: false,
    svg: {
      pdf: PdfIconSvg,
      plain: TxtIconSvg,
      jpg: ImgIconSvg,
      png: ImgIconSvg,
      svg: ImgIconSvg,
      webp: ImgIconSvg,
      jpeg: ImgIconSvg,
      gif: GIFIconSvg,
      mp4: Mp4IconSvg,
      html: DocIconSvg,
      sh: DocIconSvg,
      optionsIcon: OptionsIcon,
      zip: ZipIcon,
      fallback: FallBackIcon
    },
    dropDownItems: [
      {
        svg: ShareIcon,
        name: 'Share',
        action: 'share'
      },
      // {
      //   svg: GetLinkIcon,
      //   name: 'Get link',
      //   action: 'getLink'
      // },
      {
        svg: DownloadIcon,
        name: 'Download',
        action: 'downloadFile'
      },
      {
        svg: DeleteIcon,
        name: 'Delete',
        action: 'deleteFile'
      }
      // {
      //   svg: TaggedIcon,
      //   name: 'Tag',
      //   action: 'tag'
      // }
    ]
  }),
  methods: {
    ...mapMutations([
      'updateLoadingStatus'
    ]),
    async downloadFile () {
      const res = await this.getJackalContract.get_contents(this.viewingKey(), this.getAddress + this.getActiveDir + '/' + this.name)
      const f = JSON.parse(res.file.contents)
      const file: any = await fetchFile(f, this.url)
      const aTag = document.createElement('a')
      aTag.href = URL.createObjectURL(file.data)
      aTag.download = file.name
      aTag.target = '_blank'
      aTag.click()
    },
    async previewFile (status: boolean) {
      this.updateLoadingStatus(true)

      if (!status) {
        this.previewImg = ''
        this.previewFileSrc = ''
      } else {
        const res = await this.getJackalContract.get_contents(this.viewingKey(), this.getAddress + this.getActiveDir + '/' + this.name)
        const data = JSON.parse(res.file.contents)
        const file: any = await fetchFile(data, this.url)

        const fileType = this.ident.split('/')[0]
        if (fileType === 'image') {
          const newBlob = new Blob([file.data], { type: this.ident })
          const imgUrl = URL.createObjectURL(newBlob)
          this.previewImg = imgUrl
        } else {
          const newBlob = new Blob([file.data], { type: this.ident })
          const fileUrl = URL.createObjectURL(newBlob)
          this.previewFileSrc = fileUrl
        }
      }

      this.updateLoadingStatus(false)
    },
    formatFileSize (size: number) {
      // raw size is in Bytes
      let fileSize
      let fileUnit
      if (size > 1073741824) {
        fileSize = size / 1073741824
        fileUnit = 'GB'
      } else if (size > 1048576) {
        fileSize = size / 1048576
        fileUnit = 'MB'
      } else if (size > 1024) {
        fileSize = size / 1024
        fileUnit = 'KB'
      } else {
        fileSize = size
        fileUnit = 'B'
      }
      return `${fileSize.toFixed(2)} ${fileUnit}`
    },
    viewingKey () {
      return viewingKeyManager.get(this.getJackalContract.at)
    },
    toggleDropDown (status: boolean) {
      this.isOpen = status
    },
    togglePermissionPopUp (status:boolean) {
      this.permissionPopup = status
    },
    async shareBtnClick () {
      const recipientAddr = this.$refs.addressInput.value.trim()
      const addressPrefix = recipientAddr.substring(0, 7)
      if (recipientAddr === null || recipientAddr.length === 0 || addressPrefix !== 'secret1' || recipientAddr.length !== 45 || recipientAddr === this.getAddress) {
        alert('Please enter a valid address')
      } else {
        const alreadyShare = this.allowReadList.includes(recipientAddr)
        if (!alreadyShare) {
          this.updateLoadingStatus(true)
          const messageObject = {
            path: this.filePath,
            type: this.ident,
            value: 1
          }
          const forScrt = {
            path: this.filePath,
            address_list: [recipientAddr],
            message: JSON.stringify(messageObject)
          }
          const contractTxResponse = await this.getJackalContract.allow_read(forScrt)
          console.log(contractTxResponse)
          this.updateLoadingStatus(false)
        } else {
          alert(`You already share this file with ${recipientAddr}`)
        }
      }
      this.togglePermissionPopUp(false)
    },
    async share () {
      await this.togglePermissionPopUp(true)
      this.$refs.popupContent.focus()
      // Query allow_read_list to see what sup
      const res = await this.getJackalContract.get_contents(this.viewingKey(), this.getAddress + this.getActiveDir + '/' + this.name)
      const readList = res.file.allow_read_list
      this.allowReadList = readList.data
    },
    async unshare (addressToRemove: string) {
      if (addressToRemove === null || addressToRemove.length === 0) {
        // do nothing
      } else {
        this.updateLoadingStatus(true)
        const messageObject = {
          path: this.filePath,
          type: this.ident,
          // minus one because we are removing permission
          value: -1
        }
        const forScrt = {
          path: this.filePath,
          address_list: [addressToRemove],
          message: JSON.stringify(messageObject),
          notify: true
        }
        await this.getJackalContract.disallow_read(forScrt)
        this.updateLoadingStatus(false)
        this.togglePermissionPopUp(false)
      }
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
      currentDir.fileChildren = currentDir.fileChildren.filter((e: any) => e.path !== fileToRemove)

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
  position: relative;
  z-index: 0;
}
.svg .tooltiptext {
  opacity: 0;
  width: 120px;
  bottom: -12px;
  left: 50%;
  margin-left: -60px;
  position: absolute;
  background: #078286;
  border-radius: 16px;
  text-align: center;
  font-size: 13px;
  padding: 2px;
  transition: all 0.3s ease-out;
}
.svg:hover .tooltiptext {
  opacity: 0.7;
}
.svg:focus-visible {
  outline: none;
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

.preview-container{
  position: absolute;
  width: 100vw;
  height: 100vh;
  margin: auto;
  top: 0;
  left: 0;
  z-index: 1;
  background: rgba(4, 13, 32, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
}
.preview-container img{
  max-width: 400px;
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

.popup {
  position: absolute;
  top: 0;
  left: 0;
  background: #040D2185;
  width: 100vw;
  height: 100vh;
  display:flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  color: #cdcdcd;
}
.popup-content {
  padding: 1.5rem 2rem;
  padding-right: 3rem;
  z-index: 1;
  background: #0B152C;
  border: 1px solid #078286;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1rem;
  position: relative;
}
.popup-content:focus-visible {
  outline: none;
}

.allow-section input {
  width: 70%;
  height: 25px;
  background:#172138;
  border: 1px solid #757B87;
  padding: 1px;
  padding-left: 10px;
  border-radius: 5px;
  color:#E6E6E6;
}
.allow-section input:focus-visible{
  outline: none;
  border-bottom: 1px solid white;
}

.allow-section button {
  width: 20%;
  margin: 10px;
}
.recipient{
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  margin: 10px 0;
}
.sharing-file-name{
  color: white;
  border-bottom: 1px solid white;
}
.close-popup {
    position: absolute;
    top: 0;
    right: 0;
    margin-top: 6px;
    margin-right: 14px;
    font-weight: 800;
    font-size: 19px;
}
</style>
