<template>
  <div class="folders">
    <GrabFileIcon :ident="'pdf'" />
    <GrabFileIcon :ident="'txt'" />
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import GrabFileIcon from '@/components/GrabFileIcon.vue'

@Options({
  components: [
    GrabFileIcon
  ],
  props: {
    dirs: Array,
    mode: String
  }
})
export default class Folders extends Vue {}
</script>

<style scoped lang="scss">
GrabFileIcon {
  height: 25px;
  width: 25px;
}

</style>
