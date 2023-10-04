<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="wallet-selection-modal-header"
        class="wallet-selection-modal box"
        role="dialog"
      >
        <form>
          <h2 id="wallet-selection-modal-header">Wallet Options</h2>
            <div class="block" v-if="availableWallets.keplr">
              <input
                id="radio-keplr"
                v-model="walletSelection"
                name="wallet"
                type="radio"
                value="keplr"
              />
              <label for="radio-keplr">
                <span aria-hidden="true" class="icon">
                  <KeplrLogo v-if="props.activeStore.darkMode"/>
                  <KeplrDarkLogo v-else />
                </span>
                <span class="sr-only"> Keplr </span>
              </label>
            </div>

            <div class="block" v-if="!availableWallets.keplr">
              <a
                class="install"
                href="https://chrome.google.com/webstore/detail/keplr/dmkamcknogkgcdfhhbddcghachkejeap"
                target="_blank"
              >
                <span aria-hidden="true" class="icon">
                  <KeplrLogo v-if="props.activeStore.darkMode"/>
                  <KeplrDarkLogo v-else />
                </span>
                <span class="sr-only"> Keplr </span>
                (Install)
              </a>
            </div>

            <div class="block" v-if="availableWallets.leap">
              <input
                id="radio-leap"
                v-model="walletSelection"
                name="wallet"
                type="radio"
                value="leap"
              />
              <label for="radio-leap">
                <span aria-hidden="true" class="icon">
                  <LeapLogo v-if="props.activeStore.darkMode"/>
                  <LeapDarkLogo v-else />
                </span>
                <span class="sr-only"> Leap </span>
              </label>
            </div>

            <div class="block" v-else>
              <a
                class="install"
                href="https://chrome.google.com/webstore/detail/leap-cosmos-wallet/fcfcfllfndlomdhbehjjcoimbgofdncg"
                target="_blank"
              >
                <span aria-hidden="true" class="icon">
                  <LeapLogo v-if="props.activeStore.darkMode"/>
                  <LeapDarkLogo v-else />
                </span>
                <span class="sr-only"> Leap </span>
                (Install)
              </a>
            </div>

          <div class="button-bar">
            <button class="primary-btn" type="button" @click="selected">
              Select
            </button>
            <button class="primary-btn cancel" type="button" @click="props.func(null)">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import type { ISupportedWallets } from '@jackallabs/jackal.js'
  import { WalletHandler } from '@jackallabs/jackal.js'
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import KeplrLogo from '@/assets/svg/external/KeplrLogo.vue'
  import LeapLogo from '@/assets/svg/external/LeapLogo.vue'
  import KeplrDarkLogo from '@/assets/svg/external/KeplrDarkLogo.vue'
  import LeapDarkLogo from '@/assets/svg/external/LeapDarkLogo.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  const props = defineProps<{
    activeStore: IPseudovuex
    func: any
  }>()

  const availableWallets: ISupportedWallets =
    WalletHandler.detectAvailableWallets()
  const walletSelection: Ref<string> = ref('')

  function selected() {
    console.log(walletSelection.value)
    props.func(walletSelection.value)
  }
</script>

<style lang="scss" scoped>
.wallet-selection-modal {
  text-align: left;
}

.wallet-selection-modal #wallet-selection-modal-header {
  line-height: 1;
  margin-bottom: .5em;
  font-size:2rem;
  padding:1rem;
  display:block;
}

.wallet-selection-modal input[type="radio"]{position:absolute;}
.wallet-selection-modal input[type="radio"]::before {
  display: none;
}

.wallet-selection-modal a,
.wallet-selection-modal input[type="radio"]+label {
  display: block;
  width:100%;
  border-radius:.5rem;
  border:2px solid transparent;
}

.wallet-selection-modal div.block {
  display:block;
  width:100%;
  height:auto;
}
.wallet-selection-modal div.block + div.block {
  margin-top:1rem;
}

.wallet-selection-modal div.block input[type="radio"]+label {
  display:block;
  width:100%;
  height:auto;
  padding:0;
  margin:0;

}

.wallet-selection-modal .install span.icon {
  display:inline-block;
  width:auto;
  height:48px;
}

.wallet-selection-modal div.block input[type="radio"]+label span.icon {
  display:block;
  width:100%;
  height:48px;
}

.wallet-selection-modal .install span.icon svg,
.wallet-selection-modal input[type="radio"]+label span.icon svg{
  display:inline-block;
  width:auto;
  max-width:100%;
  height:48px;
}

.wallet-selection-modal a:focus,
.wallet-selection-modal input[type="radio"]:focus+label {
  outline: 2px solid #fff;
}

.wallet-selection-modal input[type="radio"]:checked+label {
  border:2px solid var(--clr-blue-tiffany);

}

.wallet-selection-modal .button-bar {text-align:center;display:block;width:100%;}
.wallet-selection-modal .button-bar .primary-btn + .primary-btn {margin-left:1rem;}
</style>
