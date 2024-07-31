<template>
  <div class="wrapper">
    <div class="top">
      <h1>Purchase a storageplan</h1>
      <p>
        To get started using Jackal Vault you will need to purchase a storage
        plan.
        <br /><br />
        Storage plans can be purchased with JKL.
        <br /><br />
        You can purchase storage plans up to 25,620,477,900,000,000 years into
        the future.
        <br /><br />
        You’ll probably be dead by then!
      </p>
      <div class="form">
        <div class="input">
          <h2>Years</h2>
          <input />
        </div>
        <div class="input">
          <h2>Terabytes</h2>
          <input />
        </div>
        <hr />
        <div class="input">
          <h2>Total</h2>
          <h2 class="price">2165 JKL</h2>
        </div>
        <span>$96</span>
      </div>
      <button class="yellow-btn">Purchase</button>
    </div>
    <WalletInfoBottom />
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'

  const jackal = useJackalStore()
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
  .form {
    min-width: 350px;
  }
  .input {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  hr {
    width: 100%;
    height: 2px;
    background: var(--clr-off-black);
    border: none;
  }
  span {
    margin-top: -1rem;
    float: right;
    color: #6b6b6b;
  }
</style>
