<template>
  <div class="connect-wallet">
    <h1>Connect your wallet.</h1>

    <div class="wallets">
      <template v-if="jackal.availableWallets.keplr">
        <button @click="walletSelect('keplr')">
        <span aria-hidden="true" class="icon">
          <KeplrDarkLogo />
        </span>
          <span class="sr-only">Keplr</span>
        </button>
      </template>
      <template v-else>
        <a
          class="install"
          href="https://chrome.google.com/webstore/detail/keplr/dmkamcknogkgcdfhhbddcghachkejeap"
          target="_blank"
        >
        <span aria-hidden="true" class="icon">
          <KeplrDarkLogo />
        </span>
          <span class="sr-only">Keplr</span>
          (Install)
        </a>
      </template>

      <template v-if="jackal.availableWallets.leap">
        <button @click="walletSelect('leap')">
        <span aria-hidden="true" class="icon">
          <LeapDarkLogo />
        </span>
          <span class="sr-only">Leap</span>
        </button>
      </template>
      <template v-else>
        <a
          class="install"
          href="https://chrome.google.com/webstore/detail/leap-cosmos-wallet/fcfcfllfndlomdhbehjjcoimbgofdncg"
          target="_blank"
        >
        <span aria-hidden="true" class="icon">
          <LeapDarkLogo />
        </span>
          <span class="sr-only">Leap</span>
          (Install)
        </a>
      </template>
    </div>

    <div class="lower">
      <div class="jackie">
        <JackieWithKey id="jackal-key" />
      </div>
      <div class="jkl-url">
        <span>jackalprotocol.com</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import LeapDarkLogo from '@/assets/svg/external/LeapDarkLogo.vue'
  import KeplrDarkLogo from '@/assets/svg/external/KeplrDarkLogo.vue'
  import { useJackalStore, useLocalStore } from '@/stores'
  import { TSelectedWallet } from '@/types/misc.ts'
  import JackieWithKey from '@/assets/svg/JackieWithKey.vue'

  const jackal = useJackalStore()
  const local = useLocalStore()

  function walletSelect(wallet: TSelectedWallet) {
    local.saveSelectedWallet(wallet)

    jackal.init(wallet)
    jackal.ready.wallet = true
  }
</script>

<style lang="scss">
  .connect-wallet {
    margin: 5rem 3rem;
  }

  .wallets {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
  }

  //.icon svg {
  //  max-width: 145px;
  //  max-height: 3rem;
  //  margin: 0.5rem 0;
  //}

  #jackal-key {
    margin-top: 2rem;
    position: absolute;
    left: 0;
    width: 100px;
  }
</style>
