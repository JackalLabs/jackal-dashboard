<template>
  <!--  <div class="wallet">-->
  <!--    <div id="app-wallet" class="wallet">-->
  <div class="account-info">
    <template v-if="props.activeStore.selectedWallet === 'leap'">
      <div class="token">
        <span aria-hidden="true" class="icon jackal">
          <img alt="" src="@/assets/tokens/jkl_token_icon.png" />
        </span>
        <span class="text">
          <div>{{ data.jklBalance.value }} JKL</div>
        </span>
      </div>
      <span aria-hidden="true" class="icon leap">
        <LeapIcon />
      </span>
      <span class="text">
        {{ standardizeName(props.activeStore.getPrimaryRns()) }}
      </span>
      <span class="text">
        <button class="primary-btn" @click="disconnectWallet">
          <span class="text">Disconnect</span>
        </button>
      </span>
    </template>
    <template v-else-if="props.activeStore.selectedWallet === 'keplr'">
      <div class="token">
        <span aria-hidden="true" class="icon jackal">
          <img alt="" src="@/assets/tokens/jkl_token_icon.png" />
        </span>
        <span class="text">
          <div>{{ data.jklBalance.value }} JKL</div>
        </span>
      </div>
      <span aria-hidden="true" class="icon keplr">
        <KeplrIcon />
      </span>
      <span class="text">
        {{ standardizeName(props.activeStore.getPrimaryRns()) }}
      </span>
      <span class="text">
        <button class="primary-btn alt" @click="disconnectWallet">
          <span class="text">Disconnect</span>
        </button>
      </span>
    </template>
    <template v-else>
      <button class="primary-btn" @click="openWalletSelection">
        <span aria-hidden="true" class="icon">
          <WalletIcon />
        </span>
        <span class="text">Connect Wallet</span>
      </button>
    </template>

    <WalletSelectionModal v-if="data.selection.value" :func="selectWallet" />
  </div>
  <!--  </div>-->
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { standardizeName } from '@/helpers/util'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import WalletIcon from '@/assets/svg/WalletIcon.vue'
  import WalletSelectionModal from '@/components/Modals/WalletSelectionModal.vue'
  import { triggerAlertsEvent } from '@/helpers/eventBus'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    jklBalance: Ref<string>
    selection: Ref<boolean>
  }

  const data: IDataStore = {
    jklBalance: ref(
      props.activeStore.selectedWallet
        ? await props.activeStore.getJackalBalance()
        : ''
    ),
    selection: ref(false)
  }

  function openWalletSelection() {
    data.selection.value = true
  }

  async function selectWallet(selectedWallet: string | null) {
    if (!selectedWallet) {
      triggerAlertsEvent('Wallet Connection Cancelled', true)
    } else {
      await props.activeStore.setSelectedWallet(selectedWallet)
      data.jklBalance.value = await props.activeStore.getJackalBalance()
      triggerAlertsEvent('Wallet Connected', false)
    }
    data.selection.value = false
  }

  async function disconnectWallet() {
    await props.activeStore.setSelectedWallet(null)
    triggerAlertsEvent('Wallet Disconnected', false)
  }
</script>

<style lang="scss" scoped>
.icon.keplr,
.icon.leap {height:1.5rem; width:1.5rem;}


.icon.keplr svg,
.icon.leap svg {height:100%; width:100%;}


.primary-btn.alt {
  background: rgba(59, 78, 111, 0.5);
	border-radius: 2px;
	color: var(--clr-white);
	margin: 0.5em 0em 1em;
	border: 2px solid var(--clr-blue-cadet);
	border-radius: 0.25em;
}




</style>
