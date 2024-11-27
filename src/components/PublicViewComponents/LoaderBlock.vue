<template>
  <div class="loadContainer">
    <span class="loader"></span>
    <span class="preview-loading">preview loading...</span>
  </div>

</template>

<style lang="scss">
  .loader{
    display: block;
    position: relative;
    height: 20px;
    width: 140px;
    background-image:
      linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0),
      linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0),
      linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0),
      linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0);
    background-repeat: no-repeat;
    background-size: 20px auto;
    background-position: 0 0, 40px 0, 80px 0, 120px 0;
    animation: pgfill 1s linear infinite;
  }
  @keyframes pgfill {
    0% {   background-image: linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0); }
    25% {   background-image: linear-gradient(var(--clr-yellow) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0); }
    50% {   background-image: linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-yellow) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0); }
    75% {   background-image: linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-yellow) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0); }
    100% {   background-image: linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-off-cream-dark) 20px, transparent 0), linear-gradient(var(--clr-yellow) 20px, transparent 0); }
  }

  .loadContainer {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .preview-loading {
    margin-top: 1rem;
    opacity: 50%;
  }

</style>
<script setup lang="ts">
</script>