<template>
  <h1>Connect your wallet.</h1>

  <div class="wallets">
    <template v-if="true">
      <button>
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

    <template v-if="true">
      <button>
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

</template>

<script lang="ts" setup>
  import LeapDarkLogo from '@/assets/svg/external/LeapDarkLogo.vue'
  import KeplrDarkLogo from '@/assets/svg/external/KeplrDarkLogo.vue'
</script>

<style lang="scss"></style>
