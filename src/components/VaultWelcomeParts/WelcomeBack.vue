<template>
  <div class="welcome-back">
    <div class="top">
      <h1>Welcome back, {{ walletAddress || 'jkl256...123' }}</h1>
      <p>
        We missed you! Not really though, cause there is no “we”. Jackal is just
        code, there are no human emotions here. Jackal can’t “miss” anything. -
        anyways... welcome back!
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
  .welcome-back {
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
