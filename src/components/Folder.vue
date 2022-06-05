<template>
  <div class="folder">
    <div class="svg">
      <component :is="svg['zip']" />
    </div>
    <div class="ftext folder-name">{{name}}</div>
<!--    <div class="ftext folder-file-count">1337 files</div>-->
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import GrabFileIcon from '@/components/GrabFileIcon'

import PdfIconSvg from '@/assets/svg/icons/pdf'
import TxtIconSvg from '@/assets/svg/icons/txt'
import ZipIcon from '@/assets/svg/ZipIcon.vue'

@Options({
  components: {
    GrabFileIcon
  },
  props: [
    // 'ident',
    'name'
  ],
  data: () => ({
    svg: {
      pdf: PdfIconSvg,
      txt: TxtIconSvg,
      zip: ZipIcon
    }
  })
})
export default class Folder extends Vue { }
</script>

<style scoped lang="scss">

    .folder {
        height: fit-content;
        width: 200px;
        display: inline-block;
    }

    .svg{
        display: flex;
        background-color: #e4dfd0;
        border-radius: 10px;
        height: 128px;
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
        margin-top: 7px;
    }

    .folder-file-count  {
        color: #757B87;
    }

</style>
