<template>
  <div class="get-jkl">
    <div class="swap">
      <h1>Need JKL?</h1>
      <p>
        If you need to acquire JKL you can make a swap using the interface
        below. Jackal can also be traded on Osmosis or Astrovault.
      </p>
      <div class="iframe-wrapper">
        <!-- <iframe
          src="https://coinhall.org/swap?fromChain=osmosis-1&fromAsset=ibc%2F498A0751C798A0D9A389AA3691123DADA57DAA4FE165D5C75894505B876BA6E4&toChain=jackal-1&toAsset=ujkl"
          scrolling="no"
          frameborder="no"
        ></iframe> -->
      </div>
    </div>
    <ThinDark />
  </div>
</template>

<script setup lang="ts">
  import ThinDark from '@/assets/svg/Tiles/ThinDark.vue'
</script>

<style lang="scss">
  .get-jkl {
    display: grid;
    grid-template-columns: 3fr 1fr;
    // height: 100vh;
    // background: #0c1321;
    background: var(--clr-off-black);
  }
  .get-jkl h1,
  .get-jkl p {
    margin: 0 2rem;
    width: fit-content;
    color: var(--clr-cream);
  }
  .swap {
    // margin: 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }
  .iframe-wrapper {
    position: relative;
    // width: 420px;
    width: 600px;
    height: 532px;
    overflow: hidden;
    margin: 0 auto;
  }
  iframe {
    position: absolute;
    top: -140px;
    // left: -300px;
    left: -210px;
    width: 1024px;
    height: 768px;
  }
</style>
