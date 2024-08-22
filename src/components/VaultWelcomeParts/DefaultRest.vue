<template>
  <div class="default-rest">
    <FullLight class="pattern" />
  </div>
</template>

<script setup lang="ts">
  import FullLight from '@/assets/svg/Tiles/FullLight.vue'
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
  }
</style>
