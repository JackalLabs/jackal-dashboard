<template>
  <div class="loading">
    <div class="center">
    <div :class="{ 'run-right': props.runRight }" class="loading-animation">
<!--      <img-->
<!--        v-if="props.activeStore.darkMode"-->
<!--        alt="Running Light Jackal"-->
<!--        src="../assets/images/jackal_loader_light.gif"-->
<!--      />-->
<!--      <img-->
<!--        v-else-->
<!--        alt="Running Dark Jackal"-->
<!--        src="../assets/images/jackal_loader_dark.gif"-->
<!--      />-->
      <img
        alt="Running Light Jackal"
        src="../assets/images/jackal_loader_light.gif"
      />
    </div>
    <h2>{{ props.message }}</h2>
  </div>
  </div>
</template>

<script lang="ts" setup>
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  const props = defineProps<{
    activeStore: IPseudovuex
    message: string
    runRight: boolean
  }>()
</script>

<style></style>
