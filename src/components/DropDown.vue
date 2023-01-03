<template>
<div class="dropdown-content" :class=" folder && 'folder' || page "  >
    <div class="sub-menu">
        <div v-for="(item, i) in items" :key="i" class="menu-item" @click="emitEvent(item.action)">
            <component :is="item.svg"/>
            <div
              :class="item.action === 'deleteFile' && 'red-text'"
            >
              {{item.name}}
            </div>
        </div>
    </div>
</div>
  <ul class="dropdown-content">
    <li
      v-for="(item, i) in items"
      :key="i"
      class="menu-item"
      @click="emitEvent(item.action)"
    >
      <component :is="item.svg"/>
<span>{{item.name}}</span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { Options, Vue } from 'vue-class-component'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { IFileMeta } from 'jackal.js'
import DeleteIcon from '@/assets/svg/DeleteIcon.vue'
import { computed } from 'vue'


interface menuItem {
  svg: string,
  label: string,
  emitTag: string
}

const props = defineProps<{ menuItems: menuItem[] }>()
const work = computed(() => props.menuItems.map((item) => item.emitTag))
const emit = defineEmits(value[props.menuItems])


@Options({
  props: [
    'items', // string
    'folder', // string
    'page' // string
  ],
  methods: {
    emitEvent (e: Event) {
      this.$emit(e)
    }
  }
})
export default class DropDown extends Vue {}
</script>

<style scoped lang="scss">

.red-text{
  color: #c93636;
}
.dropdown-content{
  position: absolute;
  top: 60px;
  left: -90px;
  z-index: 1;
}

.sub-menu {
  display: flex;
  flex-direction: column;
  width: 161px;
  padding: 1rem;
  align-items: center;
  background-color: var(--app-background-color);
  box-shadow: 0px 4px 30px #000000;
  border-radius: 12px;
}

.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 12px;
}
.menu-item:hover {
  border-radius: 12px;
  background: #078286;
}
.menu-item svg{
  margin-left: 15px;
}

// Special classes
.folder .sub-menu{
  padding: 5px;
}
.folder .menu-item{
  justify-content: center;
  padding: 5px;
}

.governance .dropdown-content{
  top: 30px;
  left: -110px;
}

.governance .sub-menu{
  gap: 1rem;
}
.governance .menu-item{
  justify-content: center;
  cursor: pointer;
  width: 80%;
}
.governance .menu-item:first-child{
  background: #078286;
  border: 1px solid #078286;
}
.governance .menu-item:nth-child(2){
  background: #3e57b3;
  border: 1px solid #3e57b3;
}
.governance .menu-item:nth-child(3){
  background: #f09e58;
  border: 1px solid #f09e58;
}
.governance .menu-item:hover{
  background: transparent;
}
</style>
