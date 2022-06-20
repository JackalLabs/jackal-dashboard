<template>
  <div class="file">
    <div @click="download" class="svg">
      <component :is="svg[ident]" />
    </div>
    <div @click="download" class="filtext file-name">{{name}}</div>
    <div class="filtext file-file-count">{{ident == null ? "" : ident.toUpperCase() + " File"}}</div>
    <div class="filtext file-file-count">{{size + " MB"}}</div>
    <div class="dropdown-container" @mouseenter="toggleDropDown(true)" @mouseleave="toggleDropDown(false)" >
      <component class="optionIcon" :is="svg.optionsIcon"/>
      <Dropdown class="dropdown" :items="dropDownItems" v-if="isOpen" />
    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import PdfIconSvg from '@/assets/svg/icons/pdf'
import TxtIconSvg from '@/assets/svg/icons/txt'
import ImgIconSvg from '@/assets/svg/icons/img'
import OptionsIcon from '@/assets/svg/OptionsIcon'
import DocIconSvg from '@/assets/svg/icons/doc'
import Mp4IconSvg from '@/assets/svg/icons/mp4'
import Dropdown from '@/components/DropDown.vue'

import { mapGetters } from 'vuex'
import { fetchFile } from '@/helpers/fetch'
import { genContract } from '@/helpers/contract'
import { download, truncate } from '@/helpers/util'
import { viewingKeyManager, ContractDefinition } from '@stakeordie/griptape.js'

@Options({
  props: {
    ident: String,
    name: String,
    size: String,
    contract: ContractDefinition,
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
      optionsIcon: OptionsIcon
    },
    dropDownItems: [
      {
        svg: null,
        name: 'Download',
        action: download
      },
      {
        svg: null,
        name: 'Share',
        action: download
      },
      {
        svg: null,
        name: 'Get link',
        action: download
      },
      {
        svg: null,
        name: 'Delete',
        action: download
      },
      {
        svg: null,
        name: 'Tag',
        action: download
      }
    ]
  }),
  methods: {
    async download () {
      // console.log(this.getAddress + this.getActiveDir + '/' + this.name)
      const res = await this.contract.get_contents(this.viewingKey(), this.getAddress + this.getActiveDir + '/' + this.name)
      const f = JSON.parse(res.file.contents)
      const file = await fetchFile(f, this.url)
      // console.dir(file)
      const aTag = document.createElement('a')
      aTag.href = URL.createObjectURL(file.data)
      aTag.download = file.name
      aTag.target = '_blank'
      aTag.click()
    },
    viewingKey () {
      return viewingKeyManager.get(this.contract.at)
    },
    toggleDropDown (status) {
      this.isOpen = status
    }
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getNodeUrl',
      'getActiveDir',
      'getCurrentFolders',
      'getCurrentFiles',
      'getJackalContractAddress',
      'getJackalContractName'
    ]),
    contract () {
      return genContract(this.getJackalContractAddress, this.getJackalContractName)
    }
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
        grid-template-columns: 80px 200px auto 150px 100px;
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

</style>
