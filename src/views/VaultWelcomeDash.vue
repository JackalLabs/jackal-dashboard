<template>
  <div
    class="welcome"
    :class="[stage === 'create' ? 'welcome-override' : 'welcome']"
  >
    <div class="left-welcome">
      <template v-if="stage === 'wallet'">
        <ConnectWallet />
      </template>
      <template v-else-if="stage === 'purchase'">
        <PurchasePlan />
      </template>
      <template v-else-if="stage === 'create'">
        <CreateVault />
      </template>
      <template v-else-if="stage === 'welcome'">
        <WelcomeBack />
      </template>
    </div>

    <div class="rest-welcome">
      <template v-if="stage === 'purchase'">
        <GetJKL />
      </template>
      <template v-else-if="stage === 'create'">
        <SmallRest />
      </template>
      <template v-else>
        <DefaultRest />
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed } from 'vue'
  import GetJKL from '@/components/VaultWelcomeParts/GetJKL.vue'
  import DefaultRest from '@/components/VaultWelcomeParts/DefaultRest.vue'
  import ConnectWallet from '@/components/VaultWelcomeParts/ConnectWallet.vue'
  import WelcomeBack from '@/components/VaultWelcomeParts/WelcomeBack.vue'
  import PurchasePlan from '@/components/VaultWelcomeParts/PurchasePlan.vue'
  import CreateVault from '@/components/VaultWelcomeParts/CreateVault.vue'
  import SmallRest from '@/components/VaultWelcomeParts/SmallRest.vue'
  import { useJackalStore } from '@/stores'

  const jackal = useJackalStore()

  const stage = computed(() => {
    switch (true) {
      case !jackal.ready.wallet:
        return 'wallet'
      case !jackal.ready.storage:
        return 'purchase'
      case !jackal.ready.createdKey:
        return 'create'
      case jackal.ready.existingKey:
        return 'welcome'
      default:
        return ''
    }
  })
</script>

<style lang="scss">
  .welcome {
    display: grid;
    grid-template-columns: 3fr 5fr;
  }
  .welcome-override {
    display: grid;
    grid-template-columns: 6fr 1fr;
    background-color: var(--clr-box-bg);
  }
</style>
