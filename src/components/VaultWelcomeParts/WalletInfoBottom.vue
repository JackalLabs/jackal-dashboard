<template>
  <div class="bottom mb2">
      <div class="wallet">
        <!-- not sure why this local.selectedWallet returns nil -->
        <!-- <template v-if="local.selectedWallet === 'keplr'"> -->
        <template v-if="walletIsKeplr">
          <KeplrIcon />
        </template>
        <template v-else>
          <LeapIcon />
        </template>
        <div class="text">
          <p>
            <!--          Coney's Wallet-->
            {{ standardizeName(getWalletName()) }}
          </p>
          <p>{{ standardizeName(getAddress()) }}</p>
          <p>{{ realBalance }} aJKL / {{ jklBalance }} JKL</p>
        </div>
      </div>
<!--      <div class="flex-down">-->
<!--        <p id="website">jackalprotocol.com</p>-->
<!--      </div>-->
    </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue'
  import { useJackalStore } from '@/stores'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'
  import { standardizeName } from '@/helpers/util.ts'
  import { DCoin } from '@jackallabs/jackal.js-protos'

  const jackal = useJackalStore()

  const jklBalance = ref<string>('0')
  const realBalance = ref<string>('0')

  const walletIsKeplr = computed(() => {
    const selectedWallet = localStorage.getItem('selectedWallet')
    return selectedWallet === 'keplr'
  })

  function getWalletName():string {
    if (!jackal.client) {
      return ""
    }
    return jackal.client.getWalletDetails().name
  }

  function getAddress():string {
    if (!jackal.client) {
      return ""
    }
    return jackal.client.getHostAddress()
  }

  async function formatJklAmount(): Promise<void> {
    if (!jackal.client) {
      return
    }

    try {
      const bal = await jackal.client.getHostNetworkBalance(jackal.client.getHostAddress(), "ibc/926432AE1C5FA4F857B36D970BE7774C7472079506820B857B75C5DE041DD7A3")
      realBalance.value = (bal.amount / 1000000).toLocaleString(undefined, {
        maximumFractionDigits: 2
      })

      const coin = await jackal.client.getJklBalance()
      jklBalance.value = (coin.amount / 1000000).toLocaleString(undefined, {
        maximumFractionDigits: 2
      })
    } catch (e) {
      console.warn("could not update balances", e)
    }
  }

  function updateBalance() {
    formatJklAmount()
    setTimeout(() => {
      updateBalance()
    }, 5000)
  }

  onMounted(() => {

    updateBalance()

  })
</script>

<style lang="scss">
  .bottom {
    display: grid;
    grid-template-columns: 3fr 1fr;
  }
  .bottom .wallet {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin-left: 3rem;
  }
  .bottom .wallet .text {
    margin-left: 1rem;
    width: fit-content;
  }
  .bottom .wallet .text p {
    font-size: 12px;
    color: #6a6a6a;
    margin: 4px auto;
  }

  .bottom .wallet .text p:first-child {
    color: var(--clr-off-black);
    font-size: 1.2rem;
  }

  .wallet-invert .wallet .text p:first-child {
    color: white;
  }

  .wallet-invert #website {
    display: none;
  }


</style>
