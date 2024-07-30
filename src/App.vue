<template>
  <div>
    <Suspense>
      <router-view />
    </Suspense>
  </div>
</template>

<script lang="ts" setup>
  import { useLocalStore } from '@/stores'

  const local = useLocalStore()

  window.addEventListener('keplr_keystorechange', () => {
    if (local.selectedWallet === 'keplr') {
      window.location.reload()
    }
  })
  window.addEventListener('leap_keystorechange', () => {
    if (local.selectedWallet === 'leap') {
      window.location.reload()
    }
  })
</script>

<style lang="scss">
  @import '@/assets/css/jackal.scss';
  @import 'vue3-toastify/dist/index.css';
</style>
