<template>
  <audio id="publicPlayer" controls :style="{display: loaded ? 'block' : 'none'}">
    <source :src="props.src" :type="props.type">
  </audio>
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
    const audioPlayer: HTMLElement | null = document.getElementById("publicPlayer")
    if (audioPlayer) {
      audioPlayer.addEventListener("loadeddata", () => {
        loaded.value = true
      })
      const a = () => {
        if (!loaded.value) {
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
  .mt {
    margin-top: 1rem;
  }
</style>
