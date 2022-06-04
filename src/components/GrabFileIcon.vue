<template>
  <div class="svg">
    <component :is="svg[ident]" />
  </div>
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
  })
})
export default class GrabFileIcon extends Vue {}
</script>

<style scoped lang="scss">

</style>
