<template>
  <div>
    <Suspense>
      <router-view/>
    </Suspense>
  </div>
</template>

<script lang="ts" setup>
  import { useLocalStore } from '@/stores'
  import { onMounted } from 'vue'

  const local = useLocalStore()

  onMounted(() => {
    local.checkScreenSize()
  })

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

  window.addEventListener('resize', local.checkScreenSize);
</script>

<style lang="scss">
  @use "sass:meta";
  @include meta.load-css('@/assets/css/jackal.scss');
  @include meta.load-css('vue3-toastify/dist/index.css');
</style>
