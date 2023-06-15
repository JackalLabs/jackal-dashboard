<template>
  <div class="staking-card">
    <h2>{{ props.panelLabel }}</h2>
    <p>
      <span class="big">{{ condenseLargeNumbers(props.jklAmount) }}</span
      ><span class="bright"> $JKL</span>
    </p>
    <p>
      <span class="dollar-value">${{ jklToUsd() }}</span>
    </p>
    <div class="button-bar">
      <button v-if="props.func" class="primary-btn" @click="props.func()">
        {{ props.buttonLabel }}
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { condenseLargeNumbers } from '@/helpers/util'

  const props = defineProps<{
    panelLabel: string
    jklAmount: number
    jklPrice: number
    panelColor?: string
    buttonLabel?: string
    func?: any
  }>()

  function jklToUsd() {
    const nPrice = (Number(props.jklAmount) || 0) / 1000000
    const usd = nPrice * props.jklPrice
    return condenseLargeNumbers(usd, 1)
  }
</script>

<style lang="scss">
  // .tiles.staking .staking-card {
  //   h2.tiles.staking .staking-card {}
  //   p.token-amount {}
  //   p.token-amount {}
  //   .button-bar {}
  // }

  .tiles.staking .tile {
    border: none;
  }

  .tiles.staking .staking-card {
    position: relative;
    text-align: left;
    padding: 2em;
    background: var(--clr-black-rich);
    border: 2px solid transparent;
    border-radius: 1rem;
    height: 100%;
    line-height: 1.5;
    vertical-align: baseline;
    min-width: 300px;
  }

  [curr-mode='light'] .tiles.staking .staking-card {
    background: none;
    border: 1px solid var(--clr-independence);
  }

  .tiles.staking .staking-card h2,
  .tiles.staking .staking-card p {
    padding: 0;
    margin: 0 0 0.5em;
    font-size: 18px;
    font-size: 1.125rem;
    line-height: 1;
    border: none;
    color: var(--clr-gray-lavendar);
    font-weight: 100;
    letter-spacing: 0.5px;
  }

  [curr-mode='light'] .tiles.staking .staking-card h2,
  [curr-mode='light'] .tiles.staking .staking-card p {
    color: var(--clr-app-bg);
  }

  .tiles.staking .staking-card h2 {
    font-weight: 100;
    font-family: 'Gill Sans', sans-serif;
  }

  .tiles.staking .staking-card p span.big {
    font-weight: 600;
    font-size: 30px;
    color: var(--clr-white);
  }

  [curr-mode='light'] .tiles.staking .staking-card p span.big {
    color: var(--clr-app-bg);
  }

  .tiles.staking .staking-card p span.bright {
    color: var(--clr-white);
    margin-left: 6px;
  }

  [curr-mode='light'] .tiles.staking .staking-card p span.bright {
    color: var(--clr-app-bg);
  }

  .tiles.staking .tile:nth-child(2) .staking-card {
    background: var(--clr-blue-royal);
  }

  [curr-mode='light'] .tiles.staking .tile:nth-child(2) .staking-card {
    background: none;
  }

  .tiles.staking .tile:nth-child(2) .staking-card button {
    background: var(--clr-blue-cerulean);
    padding-right: 2em;
    padding-left: 2em;
    border-radius: 0.5em;
  }

  .tiles.staking .staking-card button:hover,
  .tiles.staking .staking-card button:focus {
    outline: 2px solid var(--clr-white);
  }

  .tiles.staking .staking-card .primary-btn {
    color: var(--clr-white);
  }
</style>
