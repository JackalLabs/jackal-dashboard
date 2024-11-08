<template>
  <div class="identicon" v-html="getIcon()"></div>
</template>

<script setup lang="ts">
  import { minidenticon } from 'minidenticons'

  const props = defineProps<{
    name: string
  }>()

  function getIcon() {

    return minidenticon(props.name, 0, 100)

  }
</script>

<style scoped lang="scss">
  .identicon {
    max-height: 30px;
    max-width: 30px;
  }

  .identicon > * {
    fill: var(--clr-cream);
  }
</style>