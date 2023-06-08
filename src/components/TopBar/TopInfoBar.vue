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
  header.infobar {
    display:flex;
    justify-content: space-between;
    padding:1rem 1.2rem 0 3rem;
    vertical-align: middle;
    align-items: center;
    align-content: center;
    flex-wrap:wrap;
  }
  header.infobar * {display:inline-block; vertical-align: middle;}
  header.infobar * svg {max-width:1.5rem; margin:0 .5rem;}
  header.infobar * img {max-width:2rem; margin:0 .5rem;}

  header.infobar nav {}
  header.infobar .account-info {margin-left:auto;}


  /** LIGHT MODE **/
  [curr-mode='light'] .account-info .token svg,
  [curr-mode='light'] .account-info .token svg path {
    fill: var(--clr-black-fogra) !important;
  }
</style>
