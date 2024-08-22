<template>
  <div class="purchase-plan">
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
          <input v-model="inputYear" placeholder="5" type="number" />
        </div>
        <div class="input">
          <h2>Terabytes</h2>
          <input v-model="inputTb" placeholder="10" type="number" />
        </div>
        <hr />
        <div class="input">
          <h2>Total</h2>
          <h2 class="price">{{ inputYear * inputTb * 180 }}</h2>
        </div>
        <span>${{ inputYear * inputTb * 180 * jklPrice }}</span>
      </div>
      <button class="yellow-btn" @click="purchase">Purchase</button>
    </div>
    <WalletInfoBottom />
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useJackalStore } from '@/stores'
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'

  const jackal = useJackalStore()
  const inputYear = ref<number>(0)
  const inputTb = ref<number>(0)
  const jklPrice = ref<number>(0)

  async function fetchPrice() {
    let url =
      'https://api.coingecko.com/api/v3/simple/price?ids=jackal-protocol&vs_currencies=usd'
    let res = await fetch(url)
    let data = await res.json()
    jklPrice.value = data['jackal-protocol'].usd
  }

  async function purchase() {
    let gbs = inputTb.value * 1000
    let days = inputYear.value * 365
    try {
      await jackal.buyStorage(gbs, days)
      jackal.ready.storage = true
    } catch (error) {
      console.error(error)
    }
  }

  onMounted(() => {
    fetchPrice()
  })
</script>

<style lang="scss">
  .purchase-plan {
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
  .purchase-plan .input {
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: center;
  }
  .purchase-plan input::-webkit-outer-spin-button,
  .purchase-plan input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  .purchase-plan [type='number'] {
    text-align: center;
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
