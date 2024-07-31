<template>
  <div class="bottom">
    <div class="wallet">
      <!-- not sure why this local.selectedWallet returns nil -->
      <!-- <template v-if="local.selectedWallet === 'keplr'"> -->
      <template v-if="selectedWallet === 'keplr'">
        <KeplrIcon />
      </template>
      <template v-else>
        <LeapIcon />
      </template>
      <div class="text">
        <p>
          Coney's Wallet
          <!-- {{ standardizeName() }} -->
        </p>
        <p>jkl256...444</p>
        <p>1,234 JKL</p>
      </div>
    </div>
    <p>jackalprotocol.com</p>
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore, useLocalStore } from '@/stores'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'
  import { standardizeName } from '@/helpers/util.ts'

  const jackal = useJackalStore()
  const local = useLocalStore()

  let selectedWallet = localStorage.getItem('selectedWallet')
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
