<template>
  <div class="file-tree">
    <div class="top">
      <JackalVaultLogo />
    </div>
    <div>MID SECTION</div>
    <div class="bottom">
      <p>268.52GB of 400GB used</p>
      <p>Storage plan expires in 99.2</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import JackalVaultLogo from '../../assets/svg/JackalVaultLogo.vue'
</script>

<style lang="scss">
  .file-tree {
    height: 100vh;
    background-color: var(--clr-off-cream-dark);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .file-tree .top {
    height: 10vh;
    max-width: 20vw;
    background-color: var(--clr-off-black);
    padding: 20px;
    display: flex;
    align-items: flex-end;
  }

  .file-tree .bottom {
    height: 10vh;
    background-color: var(--clr-off-black);
    color: var(--clr-cream);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .file-tree .bottom p {
    margin: 10px auto;
  }
</style>
