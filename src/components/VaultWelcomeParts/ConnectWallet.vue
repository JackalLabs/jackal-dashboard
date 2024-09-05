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

    <div class="bottom">
      <JackieWithKey id="jackal-key" />
      <p>jackalprotocol.com</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import LeapDarkLogo from '@/assets/svg/external/LeapDarkLogo.vue'
  import KeplrDarkLogo from '@/assets/svg/external/KeplrDarkLogo.vue'
  import JackieWithKey from '@/assets/svg/JackieWithKey.vue'

  import { useJackalStore, useLocalStore } from '@/stores'
  import { TSelectedWallet } from '@/types/misc.ts'
  import { toast } from 'vue3-toastify'

  const jackal = useJackalStore()
  const local = useLocalStore()

  async function walletSelect(wallet: TSelectedWallet) {
    toast.loading('Connecting Wallet')

    local.saveSelectedWallet(wallet)

    await jackal.init(wallet)
    jackal.ready.wallet = true

    toast.clearAll()
  }
</script>

<style lang="scss">
  .connect-wallet {
    height: 80vh;
    margin: 5rem 3rem;
    display: flex;
    flex-direction: column;
  }

  .connect-wallet h1 {
    font-size: 4rem;
    margin-bottom: 5rem;
  }

  .wallets {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 2rem;
  }

  .install {
    display: flex;
    gap: 0.5rem;
  }

  #jackal-key {
    // margin-top: 2rem;
    position: absolute;
    left: 0;
    bottom: 3vh;
    width: 14vh;
  }

  .connect-wallet .bottom {
    margin-top: auto;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
  }
  .connect-wallet .bottom p {
    margin-bottom: 2rem;
  }
</style>
