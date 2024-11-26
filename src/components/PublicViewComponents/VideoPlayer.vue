<template>
  <video id="publicPlayer" controls >
    <source :src="props.src" :type="props.type">
  </video>
</template>

<script setup lang="ts">

  import { onMounted } from 'vue'

  const props = defineProps<{
    src: string
    type: string
  }>()


  onMounted(() => {
    const videoPlayer: HTMLElement | null = document.getElementById("publicPlayer")
    if (videoPlayer) {
      let loaded = false
      videoPlayer.addEventListener("loadeddata", () => {
        loaded = true
      })
      const a = () => {
        if (!loaded) {
          setTimeout(a, 1000)
        } else {
          return
        }

        const ap = videoPlayer as HTMLMediaElement
        ap.load()
      }
      a()


    }
  })

</script>

<style lang="scss">

</style>
