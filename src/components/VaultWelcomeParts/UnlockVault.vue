<template>
  <div class="wrapper">
    <div class="top">
      <h1>Unlock your Jackal Vault.</h1>
      <p>
        You're almost there! You connected your wallet, you purchased a storage
        plan, you created your vault... Now it's time to unlock your vault!
        <br />
        <br />
        Youwill have to do this transaction each time you access Jackal Vault
      </p>
      <button class="yellow-btn">Unlock Vault</button>
    </div>
    <WalletInfoBottom />
  </div>
</template>

<script setup lang="ts">
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'
</script>

<style lang="scss">
  .wrapper {
    height: 85vh;
    margin: 5rem 3rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .top {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
  }
  .yellow-btn {
    background-color: var(--clr-yellow);
    padding: 1rem 5rem;
    margin: 3rem 0;
  }
</style>
