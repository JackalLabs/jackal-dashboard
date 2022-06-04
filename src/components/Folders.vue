<template>
  <div class="folders">
    <div class="limit">
      <GrabFileIcon :ident="'pdf'" :h="'25px'" :w="'25px'"/>
    </div>
    <span>hello</span>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import GrabFileIcon from '@/components/GrabFileIcon'

@Options({
  components: {
    GrabFileIcon
  },
  props: [
    'dirs',
    'mode'
  ]
})
export default class Folders extends Vue {}
</script>

<style scoped lang="scss">
.limit {
  max-height: 50px;
  max-width: 50px;
}

</style>
