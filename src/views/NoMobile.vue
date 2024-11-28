<template>
  <div class="desktop-only">
    <h1>It's time to get off your phone.</h1>
    <p>The Jackal Vault does not work on Mobile, please switch to a desktop. </p>
    <p>Sincerely,<br>Jackal Labs</p>
  </div>
</template>


<style lang="scss">
  .desktop-only {
    display: flex;
    flex-direction: column;
    max-height: 100dvh;
    height: 100dvh;
    margin: 2rem;
  }

  .desktop-only > h1 {
    font-size: 3rem;
    margin-bottom: 2rem;
    margin-top: 0;
  }

  .desktop-only > p {
    font-size: 2rem;
    margin-bottom: 2rem;
    margin-top: 0;
  }


</style>
