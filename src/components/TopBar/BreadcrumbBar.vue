<template>
    <nav aria-label="breadcrumb">
      <ul class="box">
        <li
          v-for="(name, index) in location"
          :key="index"
        > <a href="#">{{ name }}</a></li>
      </ul>
    </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import SettingsIcon from '@/assets/svg/SettingsIcon.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

const location = computed(() => ['Home', 'pictures', 'tuscany2018',])

// todo
function newLoc (index: number) {}
// async function newLoc (index: number) {
//   const path = props.activeStore.currDir?.getWhereAmI().slice(0, index + 1).toString()
//   await props.activeStore.setCurrDir(path, this.location[index])
// }
</script>

<style lang="scss">

/* all styles related to elements found only in this file */

</style>
