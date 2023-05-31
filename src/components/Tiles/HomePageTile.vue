<template>
  <li class="tile">
    <router-link :to="path" class="home-page-tile custom-states">
      <span class="icon">
        <component :is="allSvgList[icon]" />
      </span>
      <span class="text">
        {{ label }}
      </span>
    </router-link>
  </li>
</template>

<script lang="ts" setup>
  import { allSvgList } from '@/helpers/globals'

  const props = defineProps<{
    icon: string
    label: string
    path: string
  }>()
</script>

<style lang="scss"></style>
