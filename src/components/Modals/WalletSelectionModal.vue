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
          <div class="form-group" role="radio">
            <input
              type="radio"
              id="radio-keplr"
              name="wallet"
              value="keplr"
              v-model="walletSelection"
            />
            <label for="radio-keplr">
              <span aria-hidden="true" class="icon">
                <KeplrIcon />
              </span>
              <span class="text"> Keplr </span>
            </label>
            <a
              v-if="!availableWallets.keplr"
              class="primary-btn"
              href="https://chrome.google.com/webstore/detail/keplr/dmkamcknogkgcdfhhbddcghachkejeap"
              target="_blank"
            >
              Install
            </a>
          </div>
          <div class="form-group" role="radio">
            <input
              type="radio"
              id="radio-leap"
              name="wallet"
              value="leap"
              v-model="walletSelection"
            />
            <label for="radio-leap">
              <span aria-hidden="true" class="icon">
                <LeapIcon />
              </span>
              <span class="text"> Leap </span>
            </label>
            <a
              v-if="!availableWallets.leap"
              class="primary-btn"
              href="https://chrome.google.com/webstore/detail/leap-cosmos-wallet/fcfcfllfndlomdhbehjjcoimbgofdncg"
              target="_blank"
            >
              Install
            </a>
          </div>
          <div class="button-bar">
            <button class="primary-btn" type="button" @click="selected">
              Register
            </button>
            <button class="primary-btn" type="button" @click="props.func(null)">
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
  import type { ISupportedWallets } from 'jackal.js'
  import { WalletHandler } from 'jackal.js'
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import KeplrIcon from '@/assets/svg/external/KeplrIcon.vue'
  import LeapIcon from '@/assets/svg/external/LeapIcon.vue'

  const props = defineProps<{ func: any }>()

  const availableWallets: ISupportedWallets =
    WalletHandler.detectAvailableWallets()
  const walletSelection: Ref<string> = ref('')

  function selected() {
    console.log(walletSelection.value)
    props.func(walletSelection.value)
  }
</script>

<style lang="scss"></style>
