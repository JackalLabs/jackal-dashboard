<template>
  <div class="card">
    <h2>{{ props.panelLabel }}</h2>
    <p>
      <span class="big">{{ condenseLargeNumbers(props.jklAmount) }}</span>
      $JKL
    </p>
    <p>
      <span class="dollar-value">${{ jklToUsd() }}</span>
    </p>
    <div class="button-bar">
      <button v-if="props.func" @click="props.func()">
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
    return (((props.jklAmount || 0) / 1000000) * props.jklPrice).toLocaleString(
      undefined,
      { maximumFractionDigits: 2 }
    )
  }
</script>

<style lang="scss">
  // .card {
  //   h2.card {}
  //   p.token-amount {}
  //   p.token-amount {}
  //   .button-bar {}
  // }

  .tile {
    border: none;
  }

  .card {
    position: relative;
    text-align: left;
    padding: 1rem;
    border-radius: 0.5rem;
    background: #197171;
    color: var(--clr-white);
    height: 100%;
    line-height: 1;
    vertical-align: baseline;
  }

  .card h2,
  .card p {
    padding: 0;
    margin: 0;
    font-size: 18px;
    font-size: 1.125rem;
    line-height: 1;
    border: none;
  }

  .card p span.big {
    font-weight: 600;
    font-size: 30px;
  }

  .button-bar {
    display: block;
    text-align: right;
  }

  .card button {
    color: inherit;
    border: 2px solid currentColor;
    outline-color: transparent;
    padding: 0.25em 1em;
    border-radius: 7px;
    box-shadow: 0px 0px 0px #0000;
    transition: 0.4s;
  }

  .card button:hover,
  .card button:focus {
    background: inherit;
    box-shadow: 0px 0px 25px #ccc;
  }

  .tile:nth-child(2) .card {
    background: var(--clr-blue-cerulean);
  }

  .tile:nth-child(3) .card {
    background: var(--clr-white);
    color: var(--clr-app-bg);
  }
</style>
