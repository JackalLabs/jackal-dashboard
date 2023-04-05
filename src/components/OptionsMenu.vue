<template>
  <div
    class="disclosure-container"
    tabindex="-1"
  >
    <transition name="fade" appear>
      <ul class="dropdown">
        <li
          v-for="(item, index) in props.menuItems"
          :key="index"
          class="dropdown-item"
          @click="handleSelected(item.func)"
        >
          <button type="button">
            <component v-if="item.svg" :is="allSvgList[item.svg]"/>
            <span> {{ item.label }} </span>
          </button>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { allSvgList } from '@/helpers/globals'
import type IOptionsMenuItem from '@/interfaces/IOptionsMenuItem'

const props = defineProps<{ menuItems: IOptionsMenuItem[] }>()

const emit = defineEmits(['selectFunc'])

const handleSelected = (selected: any) => {
  console.log('selected', selected)
  emit('selectFunc', selected)
}
</script>

<style lang="scss"></style>
