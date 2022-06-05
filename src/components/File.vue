<template>
  <div class="folder">
    <div class="svg">
      <component :is="svg[ident]" />
    </div>
    <div class="ftext folder-name">{{name}}</div>
    <div class="ftext folder-file-count">{{ident.toUpperCase() + " File"}}</div>
    <div class="ftext folder-file-count">{{size + " MB"}}</div>
    <div class="ftext" ><component class="optionIcon" :is="svg.optionsIcon"/></div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import PdfIconSvg from '@/assets/svg/icons/pdf'
import TxtIconSvg from '@/assets/svg/icons/txt'
import OptionsIcon from '@/assets/svg/OptionsIcon'

@Options({
  props: {
    ident: String,
    name: String,
    size: String
  },
  data: () => ({
    svg: {
      pdf: PdfIconSvg,
      txt: TxtIconSvg,
      optionsIcon: OptionsIcon
    }
  })
})
export default class File extends Vue { }
</script>

<style scoped lang="scss">

    .folder {
      box-sizing: border-box;
        height: 80px;
        width: 100%;
        display: inline-grid;
        cursor: pointer;
        grid-template-columns: 80px 200px auto 120px 30px;
        padding-left: 12px;
        padding-right: 12px;
        border-radius: 12px;
        border-style: solid;
        border-width: 1px;
        border-color: rgba(0, 0, 0, 0);
    }

    .folder:hover {
        background-color: #0B152C;
        border-style: solid;
        border-width: 1px;
        border-color: #172138;
        color: white;
    }

    .folder:hover > .ftext {
      color: #E6E6E6;
    }

    .svg{
        display: flex;
        width: 100%;
        height: 100%;
        align-items: center;
    }

    .folder > .svg > svg {
        height: 60%;
        width: 100%;
        aspect-ratio: 1/1;
    }

    .ftext {
        cursor: pointer;
        display: flex;
        align-items: center;
    }

    .folder-file-count  {
        color: #757B87;
    }

    .optionIcon:hover {
      fill: rgba(255, 255, 255, 0.5);
      background-color: rgba(255, 255, 255, 0.5);
      border-radius: 8px;
    }

</style>
