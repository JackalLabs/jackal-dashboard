<template>
  <h1>Purchase a storage plan.</h1>

  <p>
    blah
  </p>

  <div class="magic">

  </div>

  <WalletInfoBottom />
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import WalletInfoBottom from '@/components/VaultWelcomeParts/WalletInfoBottom.vue'

  const jackal = useJackalStore()
</script>

<style lang="scss">

</style>
