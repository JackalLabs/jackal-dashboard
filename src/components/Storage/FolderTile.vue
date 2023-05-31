<template>
  <li class="box">
    <!-- Dropdown -->
    <div
      v-if="props.name !== 'Create a folder'"
      v-outside="closeOptions"
      class="disclosure-container"
    >
      <button
        aria-controls=""
        aria-expanded="false"
        class="disclosure-toggle"
        type="button"
        @click="openOptions()"
      >
        <component :is="miscSvgList['options']" class="optionIcon" />
      </button>
      <div class="disclosure-content">
        <OptionsMenu
          v-if="data.dropdownOpen.value"
          :menuItems="menuItems"
          @selectFunc="callMenuFunc($event)"
        />
      </div>
    </div>
    <!-- Dropdown -->
    <button type="button">
      <span aria-hidden="true" class="icon">
        <component :is="miscSvgList['folder']" />
      </span>
      <span class="text">
        {{ props.name }}
      </span>
    </button>
  </li>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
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

  interface IDataStore {
    dropdownOpen: Ref<boolean>
  }

  const data: IDataStore = {
    dropdownOpen: ref(false)
  }

  async function callMenuFunc(funcName: string) {
    console.log('funcName', funcName)
    switch (funcName) {
      case 'deleteFolder':
        await deleteFolder()
        break
      default:
        console.error('Function Selection Error')
    }
  }

  function deleteFolder() {}

  function openOptions() {
    console.log('open hit')
    data.dropdownOpen.value = true
  }

  function closeOptions() {
    console.log('close hit')
    data.dropdownOpen.value = false
  }

  function log() {
    console.log('button hit')
  }
</script>

<style lang="scss"></style>
