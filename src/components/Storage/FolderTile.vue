<template>
  <li
    class="box"
    @contextmenu.prevent="openOptions"
  >
    <button type="button">
        <span class="icon" aria-hidden="true">
          <component :is="miscSvgList['folder']" />
        </span>
      <span class="text">
          {{ props.name }}
        </span>
    </button>
    <!-- Dropdown -->
    <div v-outside="closeOptions" class="disclosure-container">
      <div class="disclosure-content" v-if="dropdownOpen.value">
        <OptionsMenu
          :menuItems="menuItems"
          @selectFunc="callMenuFunc($event)"
        />
      </div>
    </div>
    <!-- Dropdown -->
  </li>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Ref } from 'vue'
import OptionsMenu from '@/components/OptionsMenu.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { miscSvgList } from '@/helpers/globals'

const props = defineProps<{
  activeStore: IPseudovuex
  name: string
}>()

const menuItems = [
  {
    svg: 'delete',
    label: 'Delete',
    func: 'deleteFolder'
  }
]

const dropdownOpen: Ref<boolean> = ref(false)

async function callMenuFunc (funcName: string) {
  console.log('funcName', funcName)
  switch (funcName) {
    case 'deleteFolder':
      await deleteFolder()
      break
    default:
      console.error('Function Selection Error')
  }
}
function deleteFolder () {

}
function openOptions () {
  console.log('open hit')
  dropdownOpen.value = true
}
function closeOptions () {
  console.log('close hit')
  dropdownOpen.value = false
}

function log () {
  console.log('button hit')
}
</script>

<style lang="scss"></style>
