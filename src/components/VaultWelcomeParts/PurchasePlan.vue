<template>
  <div class="purchase-plan">
    <div class="top">
      <h1>Purchase a storage plan.</h1>
      <div class="summary">
        <p>
          To get started using Jackal Vault you will need to purchase a storage
          plan. Storage plans can be purchased with JKL. You can purchase storage plans up to 25,620,477,900,000,000 years into
          the future. You’ll probably be dead by then!</p>
      </div>

      <form @submit.prevent="purchase" id="buy-form">
        <div class="form-group">
          <label for="subscription-years">Years</label>
          <input id="subscription-years" v-model="inputYear" type="number" step="0.1" min="0.1" />
        </div>
        <div class="form-group">
          <label for="subscription-space">Terabytes</label>
          <input id="subscription-space" v-model="inputTb" type="number" step="0.1" min="0.1" />
        </div>
        <div id="refField" class="form-group">
          <input id="referral-code" v-model="inputRef" type="text" placeholder="Referral Code"/>
        </div>
        <hr />
        <div class="form-group">
          <h2>Total</h2>
          <h2 class="price">
            {{ storageAsJkl(inputYear, inputTb, jklPrice, isReffed()) }}
          </h2>
        </div>
        <span>${{ storageAsUsd(inputYear, inputTb, isReffed()) }}</span>
        <input type="submit" class="yellow-btn" value="Purchase" />

      </form>
    </div>
  </div>
  <WalletInfoBottom />
</template>

<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useJackalStore } from '@/stores'
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'
  import { storageAsJkl, storageAsRawUsd, storageAsUsd } from '@/helpers/util.ts'
  import { useRoute, useRouter } from 'vue-router'
  import { toast } from 'vue3-toastify'
  import { Coin } from '@keplr-wallet/types'

  const jackal = useJackalStore()
  const router = useRouter()
  const route = useRoute()

  const inputYear = ref<number>(1)
  const inputTb = ref<number>(2)
  const inputRef = ref<string>(getReferral())


  const jklPrice = ref<number>(0)

  function isReffed () {
    return inputRef.value.length > 0;
  }

  function getReferral() {
    const { r } = route.query
    if (!r) {
      return ""
    }

    if (typeof r === "string") {
      return r
    }

    return r.toString()
  }

  async function purchase () {
    await toast.promise(buyStorage(), {
      pending: 'Purchasing storage...',
      error: 'Failed to purchase storage',
      success: 'Purchased storage!'
    })
  }

  async function buyStorage () {
    const gb = inputTb.value * 1000
    const days = Math.floor(inputYear.value * 365)
    jackal.ready.storage = false

    if (!jackal.client) {
      throw ('Cannot purchase without jackal connected.')
    }
    if (!jackal.storage) {
      throw ('Cannot purchase without jackal storage connected.')
    }

    const usd = storageAsRawUsd(inputYear.value, inputTb.value, isReffed())
    const price = Math.floor(usd / jklPrice.value * 1000000 * 1.15)

    try {
      let n = inputRef.value
      if (n.endsWith('.jkl')) {
        n = n.substring(0, n.length - 4)
      }
      const coin = await jackal.client.getJklBalance()
      const hostBal = await jackal.client.getHostNetworkBalance(jackal.client.getHostAddress(), 'ibc/926432AE1C5FA4F857B36D970BE7774C7472079506820B857B75C5DE041DD7A3')

      let bal = coin.amount
      console.log('bp: ', bal, price, hostBal)
      if (bal < price) {
        if (hostBal.amount < price - bal) {
          throw ('You do not have enough JKL on Archway')
        }
        const c: Coin = {
          amount: (price - bal).toString(),
          denom: 'ibc/926432AE1C5FA4F857B36D970BE7774C7472079506820B857B75C5DE041DD7A3'
        }
        await jackal.client.ibcSend(jackal.client.getICAJackalAddress(), c, 'channel-14')
      }

      console.log(bal, price)
      const c = await jackal.client.getJklBalance()
      bal = c.amount
      while (bal < price) {
        await new Promise(r => setTimeout(r, 1000))
        const c = await jackal.client.getJklBalance()
        bal = c.amount
      }
      console.log('complete!')
      await jackal.storage.purchaseStoragePlan({
        gb,
        days,
        referrer: n + '.jkl',
        broadcastOptions: {
          monitorTimeout: 5 * 60
        }
      })
      jackal.ready.storage = true
    } catch (err: any) {
      console.error(err)
      throw(err)
    }
  }

  onMounted(async () => {
    const url =
      'https://api.coingecko.com/api/v3/simple/price?ids=jackal-protocol&vs_currencies=usd'
    jklPrice.value = await fetch(url)
      .then((res) => res.json())
      .then((res) => res['jackal-protocol'].usd)

    await router.isReady()
  })
</script>

<style lang="scss">
  .purchase-plan {
    height: 85vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 3rem;
    padding-right: 3rem;
    justify-content: space-between;
    overflow-y: scroll;
  }

  .purchase-plan .top {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    box-sizing: border-box;
    width: 100%;
  }

  #buy-form {
    width: 60%;
    margin-left: auto;
    margin-right: auto;
    margin-top: 2rem;
    z-index: 100;
  }

  .purchase-plan form {
    min-width: 350px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .purchase-plan .form-group {
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: center;
    gap: 2rem;
  }

  .purchase-plan input::-webkit-outer-spin-button,
  .purchase-plan input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  .purchase-plan [type='number'] {
    text-align: right;
  }

  .purchase-plan label {
    font-size: 2rem;
  }

  .purchase-plan input {
    border: none;
  }

  .purchase-plan input[type=number], #referral-code {
    font-size: 1.8rem;
    width: 120px;
    background: #c6c5ad;
  }

  #referral-code {
    font-size: 1rem;
    padding: 0.5rem;
    width: 100%;
  }

  hr {
    width: 100%;
    height: 2px;
    background: var(--clr-off-black);
    border: none;
  }

  #refField {
    margin-top: 1rem;
  }

  .purchase-plan span {
    margin-top: -2rem;
    text-align: right;
    color: #6b6b6b;
    font-size: 18px;
  }

  .invert {
    background-color: var(--clr-box-bg);
    color: var(--clr-text-offset);
  }

</style>
