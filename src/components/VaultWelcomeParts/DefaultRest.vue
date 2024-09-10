<template>
  <!-- <div class="default-rest">
    <FullLight class="pattern" />
  </div> -->

  <div class="default-rest">
    <div class="black-top">
      <JackalVaultLogo class="vault-logo" />
    </div>
    <div class="pattern-bottom" background="backgroundImg"></div>
  </div>
</template>

<script setup lang="ts">
  import JackalVaultLogo from '@/assets/svg/JackalVaultLogo.vue'
</script>

<style lang="scss">
  .default-rest {
    position: relative;
    // border: 5px solid red;
    height: 100vh;
    overflow: hidden;

    display: grid;
    grid-template-rows: 40fr 70fr;
  }

  .default-rest .black-top {
    background-color: var(--clr-off-black);
    color: var(--clr-off-cream-light);
    position: relative;
  }

  .default-rest .black-top .vault-logo {
    position: absolute;
    bottom: 10%;
    left: 5%;
    max-width: 600px;
    height: 32%;
    width: fit-content;
  }

  .default-rest .pattern-bottom {
    background: url('@/assets/svg/Tiles/DefaultRestPattern.svg');
  }

  .pattern {
    position: absolute;
    top: 0;
    left: 0;
    width: fit-content;
    height: 100vh;
  }
</style>
