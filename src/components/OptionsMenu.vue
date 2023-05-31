<template>
  <div class="disclosure-content" tabindex="-1">
    <transition appear name="fade">
      <ul class="dropdown">
        <li
          v-for="(item, index) in props.menuItems"
          :key="index"
          class="dropdown-item"
          @click="handleSelected(item.func)"
        >
          <button type="button">
            <component :is="allSvgList[item.svg]" v-if="item.svg" />
            <span> {{ item.label }} </span>
          </button>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script lang="ts" setup>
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
