<template>
  <div class="loading">
    <div class="center">
    <div :class="{ 'run-right': props.runRight }" class="loading-animation">
      <img
        alt="Running Light Jackal"
        src="../assets/images/jackal_loader_light.gif"
      />
    </div>
    <h2 style="color: #e6e6e6;">{{ props.message }}</h2>
  </div>
  </div>
</template>

<script lang="ts" setup>

  const props = defineProps<{
    message: string
    runRight: boolean
  }>()
</script>

<style></style>
