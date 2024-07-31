<template>
  <div class="wallet">
    <div class="wallet-logo">
      <template v-if="local.selectedWallet === 'keplr'">
        <KeplrIcon />
      </template>
      <template v-else>
        <LeapIcon />
      </template>
    </div>
    <div class="wallet-details">
      <div class="wallet-name">
        {{  }}
      </div>
      <div class="wallet-address">
        {{ standardizeName() }}
      </div>
      <div class="wallet-balance">
        {{  }} JKL
      </div>
    </div>
    <div class="jkl-url">
      <span>jackalprotocol.com</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore, useLocalStore } from '@/stores'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'
  import { standardizeName } from '@/helpers/util.ts'

  const jackal = useJackalStore()
  const local = useLocalStore()

</script>

<style lang="scss">

</style>
