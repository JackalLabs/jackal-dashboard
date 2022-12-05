<template>
  <div class="homepage">
    <div class="tiles">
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
        :desc="'sample'"
        :path="'/billing'"
      />
      <HomePageTile
        :icon="'settings'"
        :label="'Settings'"
        :desc="'sample'"
        :path="'/settings'"
      />
    </div>

  </div>
</template>

<script setup lang="ts">
import HomePageTile from '@/components/HomePageTile.vue'
import { navOptions } from '@/helpers/listOptions'

</script>

<style scoped lang="scss">
.homepage {
  width: 100%;
  display: flex;
  justify-content: center;
  //align-items: center;
}
.tiles {
  margin-top: 16px;
  margin-bottom: 16px;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-evenly;
  gap: 16px;
  overflow: auto;
}
</style>
