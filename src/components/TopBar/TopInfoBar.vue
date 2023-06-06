<template>
  <header class="infobar">
    <component
      :is="topBarComponents[element]"
      v-for="(element, index) in props.components"
      :key="index"
      :activeStore="props.activeStore"
    />
    <WalletBlock :activeStore="props.activeStore" />
  </header>
</template>

<script lang="ts" setup>
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { topBarComponents } from '@/helpers/componentSets'
  import WalletBlock from '@/components/TopBar/WalletBlock.vue'

  const props = defineProps<{
    activeStore: IPseudovuex
    components: string[]
  }>()
</script>

<style lang="scss">
  /* all styles related to only elements in this file */

  /**  STRUCTURE  **/
  header.infobar {
    display: flex;
    padding-left: 5rem;
  }

  .account-info {
    display: block;
    width:calc(100% - 2rem);
    flex: 0 0 calc(100% - 2rem);
    margin: 1rem 1rem 0 auto;
    text-align: right;
  }

  /** ACCOUNT INFO **/
  .account-info span {
    display: inline-block;
    vertical-align: middle;
    margin-left: 1rem;
    text-align: center;
  }
  .account-info .token {display:inline-block;}
  .account-info button.primary-btn span {margin:0;}
  .account-info .token span.icon {
    width: 1.25rem;
    height: 1.25rem;
  }

  .account-info .token span.icon.jackal {
    width: 2rem;
    height: 2rem;
  }

  .account-info .token svg,
  .account-info .token svg path,
  .account-info .token img {
    display: block;
    width: 100%;
    height: 100%;
    fill: var(--clr-white) !important;
  }

  /** LIGHT MODE **/
  [curr-mode='light'] .account-info .token svg,
  [curr-mode='light'] .account-info .token svg path {
    fill: var(--clr-black-fogra) !important;
  }
</style>
