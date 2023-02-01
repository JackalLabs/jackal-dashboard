<template>
  <div class="generic-modal">
    <slot name="contents"/>
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss">
.generic-modal {
  background: rgba(0, 0, 0, .8);
  position: fixed;
  z-index: 9;
  left: 0;
  top: 0;
  height: 100vh;
  width: 100vw;
}
</style>
