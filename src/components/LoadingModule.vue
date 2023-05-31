<template>
  <div class="loading">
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
</template>

<script lang="ts" setup>
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  const props = defineProps<{
    activeStore: IPseudovuex
    message: string
    runRight: boolean
  }>()
</script>

<style>
  .loading {
    background: rgba(0, 0, 0, 0.8);
    position: fixed;
    left: 0;
    top: 0;
    width: 100vw;
    height: 100vh;
    z-index: 9;
    padding: 0;
    margin: 0;
    text-align: center;
  }

  /*.loading .loading-animation {*/
  /*  width: 100%;*/
  /*  height: auto;*/
  /*  display: inline-block;*/
  /*  padding: 0;*/
  /*  margin: 3rem 0 0 0;*/
  /*}*/

  .loading .loading-animation {
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .loading .loading-animation img {
    display: block;
    width: 40%;
    margin-top: 30vh;
  }

  .app-container .loading h2 {
    width: 100%;
    text-align: center;
    display: block;
    font-size: 4rem;
    padding-top: 2rem;
    color: var(--clr-white);
  }
</style>
