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

        <OptionsMenu
          v-if="data.dropdownOpen.value"
          :menuItems="menuItems"
          @selectFunc="callMenuFunc($event)"
        />

    </div>
    <!-- Dropdown -->
    <button
      type="button"
      @click="openSubfolder"
    >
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
  import { triggerAlertsEvent, triggerLoadingEvent } from '@/helpers/eventBus'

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
    switch (funcName) {
      case 'deleteFolder':
        await deleteFolder()
        break
      default:
        console.error('Function Selection Error')
    }
  }

  async function deleteFolder() {
    if (!props.activeStore.globalFileIo) {
      throw new Error('Wallet must be connected first!')
    }
    if (!props.activeStore.currDir) {
      throw new Error('No currDir')
    }
    triggerLoadingEvent('Deleting Folder')
    await props.activeStore.globalFileIo
      .deleteTargets([props.name], props.activeStore.currDir)
      .catch((err) => {
        console.warn(err)
        triggerLoadingEvent()
      })
    triggerAlertsEvent('Deletion Successful', false)
    triggerLoadingEvent()
  }

  function openSubfolder() {
    const path = props.activeStore.getFileParent()
    props.activeStore.setCurrentFolder(path, props.name)
  }

  function openOptions() {
    data.dropdownOpen.value = true
  }

  function closeOptions() {
    data.dropdownOpen.value = false
  }
</script>

<style lang="scss"></style>
