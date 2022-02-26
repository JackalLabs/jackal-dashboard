<template>
<div class="wallet" v-if="wallet">
  <div class="name">{{ wallet.name }}</div>
  <div class="address">{{ beautifyWallet }}</div>
  <div class="balance">{{ beautifyBalance }} SCRT</div>
</div>
</template>

<script>
import { defineComponent } from 'vue'
import { bech32, coinConvert } from '@stakeordie/griptape.js'
import { Wallet } from '@/interfaces/IWallet'

export default defineComponent({
  name: 'WalletData',
  props: {
    wallet: Wallet
  },
  data: () => ({}),
  methods: {},
  computed: {
    beautifyBalance () {
      return coinConvert(this.wallet.balance, 6, 'human')
    },
    beautifyWallet () {
      return bech32(this.wallet.address)
    }
  }
})
</script>

<style scoped>

</style>
