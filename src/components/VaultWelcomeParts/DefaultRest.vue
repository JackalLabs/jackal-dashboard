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
    display: flex;
    flex-direction: column;
    height: 100dvh;
    position: relative;
    width: 60vw;
    max-width: 1200px;
  }

  .black-top {
    display: flex;
    height: 40vh;
    width: 100%;
    background-color: var(--clr-off-black);
    color: var(--clr-off-cream-light);

    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
  }

  .black-top > .vault-logo {
    width: 90%;
    height: auto;   /* Ensure the height respects the aspect ratio */
    padding-bottom: 1.5rem;
    padding-left: 2rem;
  }

  .default-rest .pattern-bottom {
    background: url('@/assets/svg/Tiles/DefaultRestPattern.svg');
    flex-grow: 1;
    display: inline-flex;
    width: 100%;
  }


</style>
