<template>
  <component :is="svg[ident]" />
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import PdfIconSvg from '@/assets/svg/icons/pdf'
import TxtIconSvg from '@/assets/svg/icons/txt'

@Options({
  props: {
    ident: String
  },
  data: () => ({
    svg: {
      pdf: PdfIconSvg,
      txt: TxtIconSvg
    }
  }),
  computed: {
    toShow () {
      return this.svg[this.ident.toString()]
    }
  }
})
export default class GrabFileIcon extends Vue {}
</script>

<style scoped lang="scss">

</style>
