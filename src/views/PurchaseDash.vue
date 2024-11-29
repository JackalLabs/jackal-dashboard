<template>
  <div class="welcome">
    <div class="left-welcome">
        <PurchasePlan />
    </div>
    <div class="rest-welcome">
        <GetJKL />
    </div>
  </div>
</template>


<style lang="scss">
  .welcome {
    display: flex;
    flex-direction: row;
    max-height: 100dvh;
    height: 100dvh;
  }
  .welcome-override {
    display: grid;
    grid-template-columns: 6fr 1fr;
    background-color: var(--clr-box-bg);
  }
  .welcome > div {
    max-height: 100dvh;
  }

  .left-welcome {
    display: inline-flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
  }

  h1 {
    font-size: 3rem;
    margin-top: 0;
    margin-bottom: 0;
  }

  .bottom {
    justify-content: space-between;
    margin-left: 0;
    display: inline-flex;
    align-items: flex-end;
    height: min-content;
  }

  .mb2 {
    margin-bottom: 2rem;
  }

  button:hover {
    background-color: var(--clr-yellow);
  }

  button {
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    background-color: var(--clr-off-cream-dark);
  }


  .bottom > p {
    height: min-content;
  }

  .flex-down {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-items: flex-end;
    justify-content: flex-end;
    padding-right: 3rem;
  }



</style>
<script setup lang="ts">
  import PurchasePlan from '@/components/VaultWelcomeParts/PurchasePlan.vue'
  import GetJKL from '@/components/VaultWelcomeParts/GetJKL.vue'
</script>