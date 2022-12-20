<template>
    <nav aria-label="breadcrumb">
      <ul class="box">
        <li
          v-for="(name, index) in location"
          :key="index"
        > <a href="#" @click="newLoc(name)">{{ name }}</a></li>
      </ul>
    </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import SettingsIcon from '@/assets/svg/SettingsIcon.vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

const location = computed(() => ['Home', 'pictures', 'tuscany2018',])

function newLoc (name: string) {
  const path = props.activeStore.getFileParent()
  props.activeStore.setCurrentFolder(path, name)
}
</script>

<style lang="scss">

/* all styles related to elements found only in this file */

</style>
