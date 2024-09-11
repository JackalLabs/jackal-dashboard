<template>
  <div class="welcome-back">
    <div class="top">
      <h1>Welcome back, {{ standardizeName(jackal.address) }}.</h1>
      <p>
        We missed you! Not really though, cause there is no “we”. Jackal is just
        code, there are no human emotions here. Jackal can’t “miss” anything. -
        anyways... welcome back!
      </p>
      <button class="yellow-btn" @click="unlock">Unlock vault</button>
    </div>
  </div>
  <WalletInfoBottom />

</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import router from '@/router'
  import { standardizeName } from '@/helpers/util'

  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'

  const jackal = useJackalStore()

  async function unlock() {
    await jackal.upgradeStorageHandler()
    if (jackal.ready.signer) {
      await router.push({ name: 'Vault' })
    }
  }
</script>

<style lang="scss">
  .welcome-back {
    display: flex;
    min-width: 30vw;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .welcome-back > .top {
    margin-left: 3rem;
    margin-right: 3rem;
  }

  .welcome-back h1 {
    display: inline-block;
    word-break: break-word;
  }

  .yellow-btn {
    background-color: var(--clr-highlight-active);
    padding: 1rem 5rem;
    margin: 3rem 0;
  }

  .yellow-btn:hover {
    color: var(--clr-cream);
    background-color: var(--clr-off-black);
  }
</style>
