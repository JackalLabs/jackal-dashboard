<template>
  <div class="files">

  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'

@Options({
  props: {
    files: Array,
    mode: String
  }
})
export default class Files extends Vue {}
</script>

<style scoped lang="scss">

</style>
