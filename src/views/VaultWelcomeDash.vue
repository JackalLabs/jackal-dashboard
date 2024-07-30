<template>
  <div class="welcome">
    <div class="left">
      <!-- <template v-if="jackal.ready.wallet"> -->
      <template v-if="view == 'connectWallet'">
        <ConnectWallet />
      </template>
      <template v-else-if="view == 'purchasePlan'">
        <PurchasePlan />
      </template>
      <template v-else-if="view == 'createVault'">
        <CreateVault />
      </template>
      <template v-else-if="view == 'unlockVault'">
        <UnlockVault />
      </template>
      <template v-else-if="view == 'welcomeBack'">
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
  const view: String = 'unlockVault'
</script>

<style lang="scss">
  .welcome {
    display: grid;
    grid-template-columns: 3fr 5fr;
  }
</style>
