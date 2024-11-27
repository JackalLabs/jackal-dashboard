<template>
  <video id="publicPlayer" controls :style="{display: loaded ? 'block' : 'none'}" >
    <source :src="props.src" :type="props.type">
  </video>
  <LoaderBlock class="mt" :style="{display: loaded ? 'none' : 'flex'}" />
</template>

<script setup lang="ts">

  import { onMounted, ref } from 'vue'
  import LoaderBlock from '@/components/PublicViewComponents/LoaderBlock.vue'
  const loaded = ref(false)

  const props = defineProps<{
    src: string
    type: string
  }>()


  onMounted(() => {
    const videoPlayer: HTMLElement | null = document.getElementById("publicPlayer")
    if (videoPlayer) {
      videoPlayer.addEventListener("loadeddata", () => {
        loaded.value = true
      })
      const a = () => {
        if (!loaded.value) {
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
