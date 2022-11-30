<template>
  <router-link
    class="home-page-tile"
    :to="path"
  >
    <div class="top">
      <div class="icon">
        <component :is="navSvgList[icon]" />
      </div>
      <h2>
        {{ label }}
      </h2>
    </div>
    <p>
      {{ desc }}
    </p>
  </router-link>
</template>

<script setup lang="ts">
import { navSvgList } from '@/helpers/globals'

defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  desc: { type: String, required: true },
  path: { type: String, required: true }
})
</script>

<style scoped>
.home-page-tile {
  width: 384px;
  height: 500px;
  background: tan;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.top {
  align-content: space-between;
}
</style>
