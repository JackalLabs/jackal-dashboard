<template>
<div class="wallet" v-if="wallet">
  <div class="name">{{ wallet.name }}</div>
  <div class="address">{{ beautifyWallet }}</div>
  <div class="balance">{{ beautifyBalance }} SCRT</div>
</div>
</template>

<script>
import { bech32, coinConvert } from '@stakeordie/griptape.js';

export default {
  name: "WalletData",
  props: [
    'wallet'
  ],
  data: () => ({}),
  methods: {},
  computed: {
    beautifyBalance() {
      return coinConvert(this.wallet.balance, 6, 'human')
    },
    beautifyWallet() {
      return bech32(this.wallet.address)
    }
  }
}
</script>

<style scoped>

</style>