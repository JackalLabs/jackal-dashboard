<template>
  <div class="progress">
    <div id="progress-bar" class="progress-bar progress-bar-striped">
      <p>{{ progress }}%</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useLocalStore } from '@/stores'

  const local = useLocalStore()

  const progress = ref(0)
  let interval: any
  let current_progress = 0
  // step is dynamic based on file size
  let fileSize = local.uploadingFileSize
  let step = randomNumberBetween(0.008, 0.009) / (fileSize / 10000000) // the smaller this is the slower the progress bar
  // console.log('---size--->', fileSize)
  // console.log('---step--->', step)

  const start = () => {
    interval = setInterval(function () {
      current_progress += step
      progress.value =
        Math.round((Math.atan(current_progress) / (Math.PI / 2)) * 100 * 100) /
        100

      const bar = document.getElementById('progress-bar')
      bar?.setAttribute('style', 'width:' + progress.value + '%')

      if (progress.value >= 100) {
        clearInterval(interval)
      } else if (progress.value >= 80) {
        step = step * 2
      }
    }, 100)
  }

  function randomNumberBetween(min: number, max: number) {
    return Math.random() * (max - min + 0.01) + min
  }
  setTimeout(start, 10000) // wait 10sec before showing up because user has to sign the tx first
</script>

<style scoped lang="scss">
  .progress {
    display: flex;
    width: 200px;
    height: 20px;
    overflow: hidden; // force rounded corners by cropping it
    font-size: 12px;
    background-color: var(--clr-off-cream-dark);
    position: fixed;
    bottom: 1%;
    right: 2%;
    z-index: 10;
  }

  .progress-bar {
    display: flex;
    flex-direction: column;
    justify-content: center;
    color: black;
    text-align: center;
    background-color: var(--clr-yellow);
  }
</style>
