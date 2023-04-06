<template>
  <li class="tile">
    <router-link
      class="home-page-tile custom-states"
      :to="path"
    >
    <span class="icon">
      <component :is="allSvgList[icon]" />
    </span>
    <span class="text">
      {{ label }}
    </span>
    </router-link>
  </li>
</template>

<script setup lang="ts">
import { allSvgList } from '@/helpers/globals'

const props = defineProps<{
  icon: string,
  label: string,
  path: string
}>()
</script>

<style lang="scss">

</style>
