<template>
  <div class="wrapper">
    <div class="top">
      <h1>Create your Jackal Vault.</h1>
      <p>
        Before you can access your vault you need to create one on the Jackal
        blockchain. Creating your vault is something that you will only have to
        do this one time.
      </p>
      <button class="yellow-btn" @click="create">Create Vault</button>
    </div>
    <WalletInfoBottom />
  </div>
</template>

<script setup lang="ts">
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'
  import { useJackalStore } from '@/stores'

  const jackal = useJackalStore()
  async function create() {
    try {
      // await jackal.storage?.initStorage()
      // jackal.ready.createdKey = true
      let storagePlan = await jackal.storage?.planStatus()
      console.log(storagePlan)
    } catch (error) {
      console.error(error)
    }
  }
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
    background-color: var(--clr-highlight-active);
    padding: 1rem 5rem;
    margin: 3rem 0;
  }
</style>
