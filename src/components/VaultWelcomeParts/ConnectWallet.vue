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
    max-height: 100vh;
    height: 100vh;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-top: 5rem;
  }

  .connect-wallet > * {
    margin: 0rem 5rem;
  }

  .connect-wallet h1 {
    font-size: 5rem;
    margin-bottom: 5rem;
  }

  .wallets {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 1rem;
    flex-grow: 1;
  }

  .wallets > button:hover {
    border-style: solid;
    border-width: 2px;
    border-color: var(--clr-off-black);
    padding-left: 0px;

  }

  .wallets > button {
    display: flex;
    justify-content: flex-start;
    padding-left: 2px;
    align-items: center;
    box-sizing: border-box;
    height: 70px;
    width: 200px;
  }





  .install {
    display: flex;
    gap: 0.5rem;
  }

  #jackal-key {
    min-width: 180px;
  }


  .connect-wallet > .bottom {
    justify-content: space-between;
    margin: 0px 1rem 0 0;
    display: inline-flex;
    align-items: flex-end;
    height: min-content;
  }

  .connect-wallet > .bottom > p  {
    text-align: right;
  }


</style>
