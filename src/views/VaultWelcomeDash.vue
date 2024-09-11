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
      case jackal.ready.existingKey:
        return 'welcome'
      case !jackal.ready.storage:
        return 'purchase'
      case !jackal.ready.createdKey:
        return 'create'
      default:
        return ''
    }
  })
</script>

<style lang="scss">
  .welcome {
    display: flex;
    flex-direction: row;
    max-height: 100vh;
    height: 100vh;
  }
  .welcome-override {
    display: grid;
    grid-template-columns: 6fr 1fr;
    background-color: var(--clr-box-bg);
  }
  .welcome > div {
    max-height: 100vh;
  }

  .left-welcome {
    display: inline-flex;
    flex-direction: column;
    flex-grow: 1;
    justify-content: space-between;
  }

  h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
    margin-top: 0rem;
    margin-bottom: 0rem;
  }

  .bottom {
    justify-content: space-between;
    margin-left: 0;
    display: inline-flex;
    align-items: flex-end;
    height: min-content;
  }

  .mb2 {
    margin-bottom: 2rem;
  }

  button:hover {
    background-color: var(--clr-yellow);
  }

  button {
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    background-color: var(--clr-off-cream-dark);
  }


  .bottom > p {
    height: min-content;
  }

  .flex-down {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-items: flex-end;
    justify-content: flex-end;
    padding-right: 3rem;
  }

  .top {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-top: 5rem;

  }

</style>
