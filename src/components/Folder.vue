<template>
  <div
    class="folder"
    tabindex="0"
    @contextmenu.prevent="toggleDropDown(true)"
    @focusout="toggleDropDown(false)"
  >
    <div class="svg">
      <component :is="svg['folder']" />
    </div>
    <div class="ftext folder-name">{{name}}</div>
    <div v-if="dropDownActive">
      Dropdown
    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import GrabFileIcon from '@/components/GrabFileIcon'

import PdfIconSvg from '@/assets/svg/icons/pdf'
import TxtIconSvg from '@/assets/svg/icons/txt'
import ZipIcon from '@/assets/svg/ZipIcon.vue'
import FolderIcon from '@/assets/svg/FolderIcon'

@Options({
  components: {
    GrabFileIcon
  },
  props: {
    name: String
  },
  data: () => ({
    dropDownActive: false,
    svg: {
      folder: FolderIcon,
      pdf: PdfIconSvg,
      txt: TxtIconSvg,
      zip: ZipIcon
    }
  }),
  methods: {
    toggleDropDown (status) {
      console.log('dropDown? :', status)
      this.dropDownActive = status
    }
  }
})
export default class Folder extends Vue { }
</script>

<style scoped lang="scss">

    .folder {
        width: 100px;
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
    .svg{
        display: flex;
        align-items: center;
        border-radius: 10px;
        height: 100px;
        cursor: pointer;

    }

    .folder > .svg > svg {
        margin-top: auto;
        margin-bottom: auto;
        height: 60%;
        width: 100%;
        aspect-ratio: 1/1;
    }

    .ftext {
        cursor: pointer;

    }

    .folder:hover > .folder-name {
        text-decoration: underline;
    }

    .folder-name {
        text-align: center;
        margin-top: 7px;
    }

    .folder-file-count  {
        color: #757B87;
    }

</style>
