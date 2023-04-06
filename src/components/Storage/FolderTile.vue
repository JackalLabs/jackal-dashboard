<template>
  <li class="box">
    <button @click="deleteFolder">
      <component :is="miscSvgList.delete" />
    </button>
    <button type="button">
        <span class="icon" aria-hidden="true">
          <component :is="miscSvgList.folder" />
        </span>
      <span class="text">
          {{ props.name }}
        </span>
    </button>
  </li>
</template>

<script setup lang="ts">
import { miscSvgList } from '@/helpers/globals'

const props = defineProps<{ name: string }>()

function deleteFolder () {

}
</script>

<style lang="scss">

</style>
