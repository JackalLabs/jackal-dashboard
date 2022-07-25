<template>
  <div class="file">
    <div
      class="svg"
      tabindex="0"
      @click="previewFile(true)"
      @focusout="previewFile(false)"
      @keydown.esc="previewFile(false)"
    >
      <component :is="svg[fileType.split('/')[1]]" />
      <span class="tooltiptext">Click to preview</span>
    </div>

    <div @click="downloadFile" class="filtext file-name">{{fileName}}</div>

    <div class="filtext file-owner">from: {{fileOwner}}</div>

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
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import PdfIconSvg from '@/assets/svg/icons/pdf.vue'
import TxtIconSvg from '@/assets/svg/icons/txt.vue'
import ImgIconSvg from '@/assets/svg/icons/img.vue'
import GIFIconSvg from '@/assets/svg/icons/gif.vue'
import OptionsIcon from '@/assets/svg/OptionsIcon.vue'
import DocIconSvg from '@/assets/svg/icons/doc.vue'
import Mp4IconSvg from '@/assets/svg/icons/mp4.vue'
import ZipIcon from '@/assets/svg/ZipIcon.vue'

import { mapGetters, mapMutations } from 'vuex'
import { fetchFile } from '@/helpers/fetch'
import { getViewingKey } from '@/helpers/util'

@Options({
  props: {
    message: ''
  },
  data: () => ({
    previewImg: '',
    previewFileSrc: '',
    fileName: '',
    filePath: '',
    fileType: '',
    fileOwner: '',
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
      zip: ZipIcon
    }
  }),
  methods: {
    ...mapMutations([
      'updateLoadingStatus'
    ]),
    async downloadFile () {
      const res = await this.getJackalContract.get_contents(getViewingKey(), this.filePath)
      const f = JSON.parse(res.file.contents)
      const file = await fetchFile(f, this.getNodeUrl)
      const aTag = document.createElement('a')
      aTag.href = URL.createObjectURL(file.data)
      aTag.download = file.name
      aTag.target = '_blank'
      aTag.click()
    },
    async previewFile (status) {
      this.updateLoadingStatus(true)

      if (!status) {
        this.previewImg = ''
        this.previewFileSrc = ''
      } else {
        const res = await this.getJackalContract.get_contents(getViewingKey(), this.filePath)
        const data = JSON.parse(res.file.contents)
        const file = await fetchFile(data, this.getNodeUrl)

        const fileType = this.fileType.split('/')[0]
        if (fileType === 'image') {
          const imgUrl = URL.createObjectURL(file?.data)
          this.previewImg = imgUrl
        } else {
          const newBlob = new Blob([file?.data], { type: this.fileType })
          const fileUrl = URL.createObjectURL(newBlob)
          this.previewFileSrc = fileUrl
        }
      }

      this.updateLoadingStatus(false)
    }
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getActiveDir',
      'getJackalContract',
      'getNodeUrl'
    ])
  },
  mounted () {
    const messageContents = JSON.parse(this.message.contents)
    this.filePath = messageContents.path
    this.fileType = messageContents.type
    const split = messageContents.path.split('/')
    this.fileName = split[split.length - 1]
    this.fileOwner = this.message.owner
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
    grid-template-columns: 80px auto 300px;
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
}
.svg .tooltiptext {
  opacity: 0;
  width: 120px;
  bottom: -12px;
  left: 50%;
  margin-left: -60px;
  position: absolute;
  z-index: 1;
  background: #078286;
  border-radius: 16px;
  text-align: center;
  font-size: 13px;
  padding: 2px;
  transition: all 0.3s ease-out;
}
.svg:hover .tooltiptext {
  opacity: 70%;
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
.file-owner {
  font-size: 10px;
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
  background: #040D2185;
  display: flex;
  align-items: center;
  justify-content: center;
}
.preview-container img{
  max-width: 400px;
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
