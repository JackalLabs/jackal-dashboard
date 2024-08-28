<template>
  <div class="get-jkl invert">
    <div class="swap">
      <div class="text-box">
        <h1>Need JKL?</h1>
        <p>
          If you need to acquire JKL you can make a swap using the interface
          below. Jackal can also be traded on Osmosis or Astrovault.
        </p>
        <p>
          Buy a little more JKL than you think you will need to cover gas fees.
        </p>
      </div>
      <div class="iframe-wrapper">
        <iframe
          allow="clipboard-read; clipboard-write"
          src="https://swapfast.app/embed/swaps?destinationAsset=ujkl&destinationChainId=jackal-1"
        />
      </div>
    </div>
    <ThinDark />
  </div>
</template>

<script setup lang="ts">
  import ThinDark from '@/assets/svg/Tiles/ThinDark.vue'
</script>

<style lang="scss">
  .invert {
    background-color: var(--clr-box-bg);
    color: var(--clr-text-offset);
    height: 100%;
  }

  .get-jkl {
    display: grid;
    grid-template-columns: 3fr 1fr;
  }

  .get-jkl h1 {
    font-size: 5rem;
  }

  .get-jkl h1,
  .get-jkl p {
    margin: 0 2rem;
    width: fit-content;
  }

  .get-jkl .swap .text-box {
    display: flex;
    flex-direction: column;
    // align-items: center;
    gap: 1rem;
    padding: 1rem 5rem;
    padding-top: 3rem;
  }

  .swap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }
  .iframe-wrapper {
    position: relative;
    height: 620px;
    width: 420px;
    overflow: hidden;
    margin: 0 auto;
  }
  iframe {
    width: 100%;
    height: 100%;
  }
</style>
