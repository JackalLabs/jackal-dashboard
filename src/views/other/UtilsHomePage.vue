<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="[]" />
    <div class="main-container">
      <main>
        <h1>Dashboard</h1>

        <ul class="tiles home">
          <HomePageTile
            v-for="(item, index) in utilsNavOptions"
            :key="index"
            :desc="item.desc"
            :icon="item.icon"
            :label="item.label"
            :path="item.path"
          />
        </ul>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import HomePageTile from '@/components/Tiles/HomePageTile.vue'
  import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
  import { utilsNavOptions } from '@/helpers/listOptions'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  const props = defineProps<{ activeStore: IPseudovuex }>()
</script>

<style lang="scss">
  .tiles.home svg path {
    fill: var(--clr-gray-lavendar);
  }

  [curr-mode='light'] .tiles.home svg path {
    fill: var(--clr-gray-med);
  }

  .tiles a {
    border: 1px solid var(--clr-box-bg);
  }

  .tiles a .icon {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }

  .tiles a:hover .icon {
    background: var(--clr-app-bg);
  }

  .tiles a .icon svg path {
    transition: 0.3s ease-in;
  }

  .tiles a:hover .icon svg path {
    fill: var(--clr-white);
  }

  .tiles a .text {
    background: var(--clr-teal);
  }

  .tiles li:nth-child(1) a .text {
    background: var(--clr-apple-granny-smith);
    color: #333;
  }

  .tiles li:nth-child(2) a .text {
    background: var(--clr-blue-cerulean);
    color: var(--clr-white);
  }

  .tiles li:nth-child(3) a .text {
    background: var(--clr-brown-sandy);
    color: #333;
  }

  .tiles li:nth-child(4) a .text {
    background: var(--clr-black-rich);
    color: var(--clr-white);
  }

  .tiles li:nth-child(5) a .text {
    background: var(--clr-white);
    color: #333;
  }

  .tiles li:nth-child(1) a:hover .text {
    color: #333;
  }

  .tiles li:nth-child(3) a:hover .text {
    color: #333;
  }

  .tiles li:nth-child(5) a:hover .text {
    color: #333;
  }

  [curr-mode='light'] .tiles a:hover .text {
    color: var(--clr-white);
  }
</style>
