<template>

  <div class="loading">
    <div class="loading-animation" :class="{ runRight: props.runRight}">
<!--      <img v-if="getCurrMode === 'dark'" src="../assets/images/jackal_loader_light.gif" alt="Running Light Jackal" />-->
      <img v-if="props.activeStore.darkMode" src="../assets/images/jackal_loader_light.gif" alt="Running Light Jackal" />
      <img v-else src="../assets/images/jackal_loader_dark.gif" alt="Running Dark Jackal" />
    </div>
    <h2>{{ props.message }}</h2>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex, message: string, runRight: boolean }>()

const getCurrMode = computed(() => document.documentElement.getAttribute("curr-mode"))

</script>

<style scoped>
.loading-animation {
  margin-left: 17%;
  margin-bottom: 10%;
  opacity: 85%;
  max-width: 70%;
}
.run-right {
  transform: scaleX(-1);
}
</style>
