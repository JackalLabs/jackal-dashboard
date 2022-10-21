<template>
  <div class="popup">
    <slot />
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'

@Options({})
export default class PopupModal extends Vue {}
</script>

<style scoped lang="scss">
.popup {
  position: absolute;
  top: 0;
  left: 0;
  background: #040d2185;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  color: #cdcdcd;
}

.close-popup {
  position: absolute;
  top: 0;
  right: 0;
  margin-top: 6px;
  margin-right: 14px;
  font-weight: 800;
  font-size: 19px;
}
</style>
