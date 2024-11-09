<template>
    <div class="main">
      <h1>View File</h1>
      <div class="file_view">
        <img width="100%" :src="data" v-if="fileType==='image'"/>
        <iframe :src="data" v-if="fileType==='pdf'" />
      </div>

    </div>
</template>

<script setup lang="ts">

  import { useJackalStore } from '@/stores'
  import { computed, onMounted, ref } from 'vue'
  import { GetFileRaw } from '@/helpers/util.ts'

  const data = ref('')
  const type = ref('')

  const jackal = useJackalStore()

  const fileType = computed(() => {
    if (type.value.startsWith("image")) {
      return "image"
    } else if (type.value === 'application/pdf') {
      return "pdf"
    }

    return ''
  })



  onMounted(async () => {
    if (!jackal.storage) {
      console.warn("storage not connected")
      return
    }

    const path = decodeURI(location.pathname).substring(6)

    console.log(path)

    const items = path.split('/')

    console.log(items)


    const address = items[0]

    console.log(address)


    const itemPath = path.substring(address.length + 1)

    const fileData = await jackal.storage.getFileMetaData(itemPath, address)

    const file = await GetFileRaw(fileData, jackal.storage)

    type.value = file.type

    console.log(file)

    const url = URL.createObjectURL(file)

    data.value = url
  })

  console.log("now viewing file as ", jackal.address)

</script>

<style lang="scss">
  html {
    max-height: 100vh;
    overflow: hidden;
  }

  .main {
    margin: 0 auto;
    // width: 100vw;
    height: 100vh;
    overflow: hidden;
    // max-width: 1400px;
    display: grid;
    grid-template-columns: 2fr 6fr 2fr;
  }

  .file_view {
    max-height: 60vh;
    max-width: 40vw;
  }

</style>
