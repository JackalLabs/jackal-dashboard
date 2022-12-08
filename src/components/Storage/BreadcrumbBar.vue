<template>
    <li
      v-for="(stem, index) in location"
      :key="index"
      @click="newLoc(index)"
    >
      <span> {{ stem }} </span>
    </li>
</template>

<script setup lang="ts">
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { computed } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

const location = computed(() => ['Home', 'pictures', 'tuscany2018',])

// todo
function newLoc (index: number) {}
// async function newLoc (index: number) {
//   const path = props.activeStore.currDir?.getWhereAmI().slice(0, index + 1).toString()
//   await props.activeStore.setCurrDir(path, this.location[index])
// }
</script>

<style scoped lang="scss">

</style>
