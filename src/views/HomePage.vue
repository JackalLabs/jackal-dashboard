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
          />
          <HomePageTile
            :icon="'home'"
            :label="'Billing'"
            :desc="''"
            :path="'/billing'"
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
.tiles.home svg path {
  fill:var(--clr-gray-lavendar);
}
[curr-mode="light"] .tiles.home svg path {
  fill:var(--clr-gray-med);
}
</style>
