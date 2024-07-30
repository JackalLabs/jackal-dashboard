<template>
  <div class="default-rest">
    <JackalPattern class="pattern" />
  </div>
</template>

<script setup lang="ts">
  import JackalPattern from '@/assets/svg/external/JackalPattern.vue'
</script>

<style lang="scss">
  .default-rest {
    position: relative;
  }
  .pattern {
    position: absolute;
    top: 0;
    left: 0;
    width: fit-content;
    height: 100vh;
    // overflow: hidden;
  }
</style>
