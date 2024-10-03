<template>
  <div class="connect-wallet">
    <h1>Connect your wallet.</h1>

    <div class="wallets">
      <template v-if="jackal.availableWallets.leap">
        <button @click="walletSelect('leap')">
          <span aria-hidden="true" class="icon">
            <LeapLogo />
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
            <LeapLogo />
          </span>
          <span class="sr-only">Leap</span>
          (Install)
        </a>
      </template>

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


    </div>

    <div class="bottom">
        <JackieWithKey id="jackal-key" />
<!--        <div class="flex-down">-->
<!--          <p id="website">Jackal Labs</p>-->
<!--        </div>-->
      </div>
    </div>
 </template>

<script lang="ts" setup>
  import LeapLogo from '@/assets/svg/external/LeapLogo.vue'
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
    local.readSelectedWallet()
    await jackal.init(wallet)
    jackal.ready.wallet = true

    toast.clearAll()
  }
</script>

<style lang="scss">
  .connect-wallet {
    max-height: 100vh;
    height: 100vh;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-top: 5rem;
  }

  .wallets {
    display: flex;
    align-items: stretch;
    flex-direction: column;
    gap: 1rem;
    flex-grow: 1;
    margin: 3rem 3rem 0rem;
  }

  .connect-wallet > h1 {
    margin: 0rem 3rem;
  }


  .wallets > button {
    min-height: 72px;
  }



  .install {
    display: flex;
    gap: 0.5rem;
  }

  #jackal-key {
    min-width: 180px;
  }

  .connect-wallet > .bottom > p  {
    text-align: right;
  }


</style>
