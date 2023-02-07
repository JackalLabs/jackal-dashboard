<template>
  <li class="tile">
    <router-link
      class="home-page-tile custom-states"
      :to="path"
    >
    <span class="icon">
      <component :is="navSvgList[icon]" />
    </span>
    <span class="text">
      {{ label }}
    </span>
    </router-link> 
  </li>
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

<style lang="scss">

</style>
