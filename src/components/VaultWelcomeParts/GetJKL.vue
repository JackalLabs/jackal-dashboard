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
        <iframe id="swap"
          allow="clipboard-read; clipboard-write"
          src="https://swapfast.app/embed/swaps?destinationAsset=ibc/926432AE1C5FA4F857B36D970BE7774C7472079506820B857B75C5DE041DD7A3&destinationChainId=archway-1"
        />
      </div>
    </div>
<!--    <ThinDark />-->
    <div class="pattern" background="backgroundImg"></div>
  </div>
</template>



<style lang="scss">
  .invert {
    background-color: var(--clr-box-bg);
    color: var(--clr-text-offset);
    height: 100%;
  }

  .get-jkl {
    display: flex;
    flex-direction: row;

    width: 60vw;
    max-width: 1200px;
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
    padding: 0 3rem;
  }

  .swap {
    display: flex;
    flex-direction: column;
    padding-top: 5rem;
    max-width: 640px;
  }
  .iframe-wrapper {
    position: relative;
    height: 520px;
    width: 420px;
    overflow: hidden;
    margin-left: 5rem;
    margin-top: 3rem;
  }
  iframe {
    width: 100%;
    height: 100%;
  }

  .pattern {
    background: url('@/assets/svg/Tiles/ThinDark.svg');
    flex-grow: 1;
    display: inline-flex;
    width: 200px;
  }

  #swap {
    border: none;
    border-radius: calc(0.75rem + 4px);
  }
</style>
