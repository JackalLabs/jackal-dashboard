<template>
  <audio id="publicPlayer" controls >
    <source :src="props.src" :type="props.type">
  </audio>
</template>

<script setup lang="ts">

  import { onMounted } from 'vue'

  const props = defineProps<{
    src: string
    type: string
  }>()


  onMounted(() => {
    const audioPlayer: HTMLElement | null = document.getElementById("publicPlayer")
    if (audioPlayer) {
      let loaded = false
      audioPlayer.addEventListener("loadeddata", () => {
        loaded = true
      })
      const a = () => {
        if (!loaded) {
          setTimeout(a, 1000)
        } else {
          return
        }

        const ap = audioPlayer as HTMLAudioElement
        ap.load()
      }
      a()


    }
  })

</script>

<style lang="scss">

</style>
