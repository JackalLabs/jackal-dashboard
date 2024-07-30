<template>
  <div class="connect-wallet">
    <h1>Connect your wallet.</h1>

    <div class="wallets">
      <template v-if="true">
        <button>
          <span aria-hidden="true" class="icon">
            <KeplrDarkLogo />
          </span>
          <!-- <span class="sr-only">Keplr</span> -->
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
          <!-- <span class="sr-only">Leap</span> -->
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
    <JackalHoldingKey id="jackal-key" />
  </div>
</template>

<script lang="ts" setup>
  import LeapDarkLogo from '@/assets/svg/external/LeapDarkLogo.vue'
  import KeplrDarkLogo from '@/assets/svg/external/KeplrDarkLogo.vue'
  import JackalHoldingKey from '@/assets/svg/external/JackalHoldingKey.vue'
</script>

<style lang="scss">
  .connect-wallet {
    margin: 5rem 3rem;
  }
  h1 {
    color: var(--clr-off-black);
    font-size: 3rem;
    margin-bottom: 5rem;
  }
  .wallets {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
  }

  .icon svg {
    max-width: 145px;
    max-height: 3rem;
    margin: 0.5rem 0;
  }
  #jackal-key {
    margin-top: 2rem;
    position: absolute;
    left: 0;
    width: 100px;
  }
</style>
