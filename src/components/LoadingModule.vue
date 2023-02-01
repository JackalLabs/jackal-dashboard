<template>
  <div class="loading">
    <div class="loading-animation" :class="{ 'run-right': props.runRight}">
      <img v-if="props.activeStore.darkMode" src="../assets/images/jackal_loader_light.gif" alt="Running Light Jackal" />
      <img v-else src="../assets/images/jackal_loader_dark.gif" alt="Running Dark Jackal" />
    </div>
    <h2>{{ props.message }}</h2>
  </div>
</template>

<script setup lang="ts">
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
const props = defineProps<{ activeStore: IPseudovuex, message: string, runRight: boolean }>()
</script>

<style scoped>
.loading-animation {
  margin-left: 20%;
  opacity: 85%;
  max-width: 70%;
}
.run-right {
  transform: scaleX(-1);
}
.loading {
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
}
.patience h2 {
  font-size: 30px;
}
</style>
