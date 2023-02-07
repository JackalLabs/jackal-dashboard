<template>
  <div class="template-container">
  <TopInfoBar :activeStore="props.activeStore" :components="[]" />
  <div class="main-container">
      <main>
        <h1>Dashboard</h1>

        <ul class="tiles home">
          <HomePageTile
            v-for="(item, index) in navOptions"
            :key="index"
            :icon="item.icon"
            :label="item.label"
            :desc="item.desc"
            :path="item.path"
            :class="custom-states"
          />
          <HomePageTile
            :icon="'home'"
            :label="'Billing'"
            :desc="''"
            :path="'/billing'"
            :class="custom-states"
          />
        </ul>
      </main>
  </div>
</div>
</template>

<script setup lang="ts">
import HomePageTile from "@/components/HomePageTile.vue";
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import { navOptions } from "@/helpers/listOptions";
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()
</script>

<style lang="scss">
/*  pattern:  .tiles.home > li > a > .icon + .text {} */

.tiles > * {padding:0; flex:0 0 23%; border-color:transparent}
.tiles.home a {display:block; border-radius: .5rem; overflow:hidden; padding:1px 1px 0 1px}
.tiles li:nth-child(1) a  {background:var(--clr-apple-granny-smith);color:var(--clr-app-bg);}
.tiles li:nth-child(2) a  {background:var(--clr-blue-cerulean); color:var(--clr-white)}
.tiles li:nth-child(3) a  {background:var(--clr-brown-sandy);color:var(--clr-app-bg)}
.tiles li:nth-child(4) a  {background:var(--clr-black-rich);color:var(--clr-white)}
.tiles li:nth-child(5) a  {background:var(--clr-white);color:var(--clr-app-bg)}

.tiles.home a .icon {
    display:block;
    padding:2rem .5rem;
    background:var(--clr-box-bg);
    border-top-left-radius: .5rem;
    border-top-right-radius: .5rem;
    border-bottom:1px solid var(--clr-box-bg);
    transition:.3s ease-in-out
}

.tiles.home a .icon svg {
  width:3rem;
  height:3rem;
  display:inline-block;
  fill:var(--clr-blue-cadet);
}
.tiles.home a .icon svg path {
  fill:inherit;
}

.tiles.home a .text {
  display:block;
  padding:.5rem;
  text-align:left;
}

.tiles.home a:focus {
  outline:none;
}

.tiles.home > *:hover .icon,
[curr-mode="light"] .tiles.home > *:hover .icon,
.tiles.home a:focus .icon,
[curr-mode="light"] .tiles.home a:focus .icon {background:#0000;}

.tiles.home > *:hover .icon svg,
.tiles.home > *:hover .icon svg path,
.tiles.home a:focus .icon svg,
.tiles.home a:focus .icon svg path {fill:currentColor}

[curr-mode="light"] .tiles.home a {padding:2px 2px 0 2px}
[curr-mode="light"] .tiles.home a .icon {background:var(--clr-white);border-bottom-color:var(--clr-app-color)}

</style>
