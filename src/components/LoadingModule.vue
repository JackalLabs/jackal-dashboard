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
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
const props = defineProps<{ activeStore: IPseudovuex, message: string, runRight: boolean }>()
</script>

<style scoped>
.loading-animation {}
.run-right {}
.loading {}
.patience h2 {}
.loading {background:rgba(0,0,0,.8); position:fixed; z-index: 9; left:0; top:0; width:100%; height:100%;}
.loading-animation{position:fixed; z-index: 9; left:5rem; top:0; width:100%; height:100%; display:block;   }
h2 {position:absolute; bottom:1rem;left:0; width:100%; text-align:center; display:block; font-size:3rem;}
/*  what differentiates shown vs not shown */
</style>
