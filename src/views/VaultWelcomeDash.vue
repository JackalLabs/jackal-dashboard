<template>
  <div class="welcome">
    <div class="left">
      <template v-if="!jackal.ready.wallet">
        <ConnectWallet />
      </template>
      <template v-if="2">
        <PurchasePlan />
      </template>
      <template v-if="3">
        <CreateVault />
      </template>
      <template v-if="4">
        <UnlockVault />
      </template>
      <template v-else>
        <WelcomeBack />
      </template>
    </div>
    <div class="rest">
      <!-- change this v-if when done -->
      <template v-if="false">
        <GetJKL />
      </template>
      <template v-else>
        <DefaultRest />
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import GetJKL from '@/components/VaultWelcomeParts/GetJKL.vue'
  import DefaultRest from '@/components/VaultWelcomeParts/DefaultRest.vue'
  import ConnectWallet from '@/components/VaultWelcomeParts/ConnectWallet.vue'
  import WelcomeBack from '@/components/VaultWelcomeParts/WelcomeBack.vue'
  import PurchasePlan from '@/components/VaultWelcomeParts/PurchasePlan.vue'
  import CreateVault from '@/components/VaultWelcomeParts/CreateVault.vue'
  import UnlockVault from '@/components/VaultWelcomeParts/UnlockVault.vue'
  import { useJackalStore } from '@/stores'

  const jackal = useJackalStore()
</script>

<style lang="scss">
  .welcome {
    display: grid;
    grid-template-columns: 2fr 4fr;
  }
</style>
