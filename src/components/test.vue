<template>
<div></div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'

@Options({

})
export default class Test extends Vue { }
</script>

<style scoped lang="scss">
div {
  width: 500px;
  height: 400px;
  z-index: 5;
  background: red;
  position: relative;
}
</style>
