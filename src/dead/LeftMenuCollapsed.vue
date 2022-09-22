<template>
  <div class="left-menu">
    <div class="logo"></div>
    <div class="padding"></div>
    <div class="uncollapse"></div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

@Options({
  props: {}
})
export default class LeftMenuCollapsed extends Vue {}
</script>

<style scoped lang="scss">
.logo {
  height: 50px;
}
.padding {
  height: 50px;
}
.uncollapse {
  width: 24px;
}
</style>
