<template>
  <div :class="error && 'error'" class="alerts" role="alert">
    <h2>
      <span class="icon">{{ error ? '✖' : '✔' }}</span>
      <span class="text">{{
        error ? 'Request Failed' : 'Request Succeeded'
      }}</span>
    </h2>
    <p class="message">{{ message }}</p>
    <!--    <p class="hide">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>-->
    <p class="when">Just now</p>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps({
    message: { type: String, required: true },
    error: { type: Boolean, required: true }
  })
</script>

<style scoped>
  .alerts {
    background: teal;
    display: block;
    min-width: 1rem;
    max-width: 50%;
    position: fixed;
    bottom: 1rem;
    right: -101%;

    padding: 1rem 2rem;
    color: white;
    border-radius: 0.5rem;
    box-shadow: -2px 3px 12px #92929226;
    transition: 1s;
    animation: notify 5s;
  }

  .alerts.error {
    background: var(--clr-alert);
  }

  .alerts h2 {
    border-bottom: 1px solid var(--clr-white);
    text-align: right;
  }

  .alerts h2 .icon {
    float: left;
    margin-right: 1rem;
  }

  .alerts .when {
    width: 100%;
    text-align: right;
    opacity: 0.7;
  }

  .alerts:hover .hide {
    display: none;
  }

  @keyframes notify {
    0% {
      right: -101%;
    }
    25% {
      right: 1rem;
    }
    75% {
      right: 1rem;
    }
    100% {
      right: -101%;
    }
  }
</style>
