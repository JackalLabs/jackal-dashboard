<template>
  <div class="welcome">
    <div class="left-welcome">
      <template v-if="!jackal.ready.wallet">
        <ConnectWallet />
      </template>
      <template v-else>
        <template v-if="jackal.ready.existingKey">
          <WelcomeBack />
        </template>
        <template v-else>
          <template v-if="!jackal.ready.storage">
            <PurchasePlan />
          </template>
          <template v-if="!jackal.ready.createdKey">
            <CreateVault />
          </template>
          <template v-else>
            <UnlockVault />
          </template>
        </template>
      </template>
    </div>

    <div class="rest-welcome">
      <p>
        {{ jackal.ready.storage }}
      </p>
      <template v-if="jackal.ready.storage == false">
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
    grid-template-columns: 3fr 5fr;
  }
</style>
