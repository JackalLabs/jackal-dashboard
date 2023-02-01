<template>
  <div class="loading">
    <div :class="{ 'run-right': props.runRight}" class="loading-animation">
      <img v-if="props.activeStore.darkMode" alt="Running Light Jackal" src="../assets/images/jackal_loader_light.gif"/>
      <img v-else alt="Running Dark Jackal" src="../assets/images/jackal_loader_dark.gif"/>
    </div>
    <h2>{{ props.message }}</h2>
  </div>
</template>

<script setup lang="ts">
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
const props = defineProps<{ activeStore: IPseudovuex, message: string, runRight: boolean }>()
</script>

<style scoped>
/*.loading-animation {}*/
/*.loading {}*/
/*.patience h2 {}*/



.loading {
  background: rgba(0, 0, 0, .8);
  position: fixed;
  z-index: 9;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
}

.loading-animation {
  position: fixed;
  z-index: 9;
  top: 15%;
  width: 100%;
  /*height: 100%;*/
  display: block;
}
.run-right {
  transform: scaleX(-1);
  left: -10rem;
}

img {
  width: 90%;
}

h2 {
  position: absolute;
  bottom: 1rem;
  left: 0;
  width: 100%;
  text-align: center;
  display: block;
  font-size: 3rem;
}

/*  what differentiates shown vs not shown */
</style>
