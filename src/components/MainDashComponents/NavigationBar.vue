<template>
  <div class="navigation">{{ jackal.currDir }}</div>
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'

  const jackal = useJackalStore()

  console.log(jackal.currDir)
</script>

<style lang="scss">
  .navigation {
    width: 80%;
    padding: 10px;
    background: var(--clr-off-cream-dark);
    height: 1.5rem;
  }
</style>
