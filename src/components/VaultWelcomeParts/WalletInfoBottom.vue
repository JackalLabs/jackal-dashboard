<template>
  <div class="bottom">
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
           {{ standardizeName(jackal.client.getWalletDetails().name) }}
        </p>
        <p>{{ standardizeName(jackal.client.getJackalAddress()) }}</p>
        <p>{{ jklBalance }} JKL</p>
      </div>
    </div>
    <p>jackalprotocol.com</p>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'
  import { standardizeName } from '@/helpers/util.ts'

  const jackal = useJackalStore()
  const local = useLocalStore()

  const jklBalance = ref<string>('0')

  const walletIsKeplr = computed(() => {
    const selectedWallet = localStorage.getItem('selectedWallet')
    return selectedWallet === 'keplr'
  })

  async function formatJklAmount(): Promise<void> {
    if (!jackal.client) {
      return
    }
    const coin = await jackal.client.getJklBalance()
    jklBalance.value = (coin.amount / 1000000).toLocaleString(undefined, {
      maximumFractionDigits: 2
    })
  }

  onMounted(() => {
    formatJklAmount()
  })
</script>

<style lang="scss">
  .bottom {
    display: grid;
    grid-template-columns: 3fr 1fr;
  }
  .wallet {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }
  .text {
    margin-left: 1rem;
    width: fit-content;
  }
  .text p {
    font-size: 12px;
    color: #6a6a6a;
    margin: 4px auto;
  }
  .text p:first-child {
    color: var(--clr-off-black);
    font-size: 1.2rem;
  }
</style>
