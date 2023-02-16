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
            class="custom-states"
          />
          <HomePageTile
            :icon="'bill'"
            :label="'Billing'"
            :desc="''"
            :path="'/billing'"
            class="custom-states"
          />
          <HomePageTile
            :icon="'settings'"
            :label="'Settings'"
            :desc="''"
            :path="'/settings'"
            class="custom-states"
          />
          <HomePageTile
            :icon="'scrt'"
            :label="'SCRT Airdrop'"
            :desc="''"
            :path="'/airdrop'"
            class="custom-states"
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

.app-container .tiles.home>li.tile {
  padding: 0;
  flex: 0 0 23%;
  border-color: transparent;
  background: transparent;
}

.tiles.home a {
  display: block;
  border-radius: .5rem;
  overflow: hidden;
  padding: 1px 1px 0 1px;
}

.tiles.home a .icon {
  display: block;
  padding: 2rem 0;
  border-top-left-radius: .5rem;
  border-top-right-radius: .5rem;
  text-align:center;
}

.tiles.home a .icon svg {
  width: 3rem;
  height: 3rem;
  display: inline-block;
}

.tiles.home a .text {
  display:block;
  outline: none;
  padding:.5rem 1rem;
  text-align:left;
}

/* tile specific */
.tiles.home li:nth-child(5n+1) a {background:var(--clr-apple-granny-smith); color:var(--clr-app-bg);}
.tiles.home li:nth-child(5n+2) a {background:var(--clr-blue-cerulean); color:var(--clr-white)}
.tiles.home li:nth-child(5n+3) a {background:var(--clr-brown-sandy);color:var(--clr-app-bg)}
.tiles.home li:nth-child(5n+4) a {background:#197171;color:var(--clr-white)}/* has contrast of 3.14:1 with app bg */
//.tiles.home li:nth-child(5) a {background:var(--clr-white);color:var(--clr-app-bg)}
.tiles.home li:nth-child(5n+5) a {background:var(--clr-blue-cadet);color:var(--clr-app-bg)}

/* default */
.tiles.home li a .icon {
  background: var(--clr-box-bg);
  color:var(--clr-white);
  border-bottom: 1px solid var(--clr-box-bg);
  transition:.3s;
}
/* hover and focus */
.tiles.home li a:hover .icon,
.tiles.home li a:focus .icon {
  background: inherit;
  color:inherit;
  border-bottom: 1px solid var(--clr-box-bg);
}
/* light mode default */
[curr-mode="light"] .tiles.home li a {padding:2px 2px 0 2px}
[curr-mode="light"] .tiles.home li a .icon {
  background:var(--clr-white);
  color:var(--clr-app-bg);
  border-color:#0000;
}
/* light mode hover and focus */
[curr-mode="light"] .tiles.home li a:hover .icon,
[curr-mode="light"] .tiles.home li a:focus .icon {
  background:inherit;
  color:inherit;
  border-bottom:1px solid currentColor;
}


//.tiles.home li:nth-child(5) a:hover,
//.tiles.home li:nth-child(5) a:focus {background:var(--clr-blue-cadet); color:var(--clr-white); }
//
//.tiles.home li:nth-child(5) a .text,
//.tiles.home li:nth-child(5) a .icon,
//[curr-mode="light"] .tiles.home li:nth-child(5) a .text,
//[curr-mode="light"] .tiles.home li:nth-child(5) a .icon {transition:.3s;}
//
//.tiles.home li:nth-child(5) a:hover .icon,
//.tiles.home li:nth-child(5) a:focus .icon,
//[curr-mode="light"] .tiles.home li:nth-child(5) a:hover .icon,
//[curr-mode="light"] .tiles.home li:nth-child(5) a:focus .icon,
//.tiles.home li:nth-child(5) a:hover .text,
//.tiles.home li:nth-child(5) a:focus .text,
//[curr-mode="light"] .tiles.home li:nth-child(5) a:hover .text,
//[curr-mode="light"] .tiles.home li:nth-child(5) a:focus .text {background:inherit; color:inherit;}



</style>
