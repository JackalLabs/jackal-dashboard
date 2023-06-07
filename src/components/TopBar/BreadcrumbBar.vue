<template>
  <nav aria-label="breadcrumb">
    <ul class="box">
      <li v-for="(name, index) in location()" :key="index">
        <a href="#" @click="jumpToBreadcrumb(index)">{{ name }}</a>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" setup>
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { useRoute } from 'vue-router'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  function location() {
    if (useRoute()?.path === '/utils/tests') {
      return ['Home', 'pictures', 'tuscany2018'] // placeholder location for test page
    } else if (props.activeStore.currDir) {
      const loc = props.activeStore.getFileParent().split('/')
      loc.shift()
      return loc
    } else {
      return []
    }
  }

  function jumpToBreadcrumb(index: number) {
    const indexWithOffset = Number(index) + 1
    const path = props.activeStore.getFileParent().split('/')
    const newPath = path.slice(0, indexWithOffset)
    props.activeStore.setCurrentFolder(newPath.join('/'), path[indexWithOffset])
  }
</script>

<style lang="scss">
  /** BREAD **/
  header.infobar nav[aria-label='breadcrumb'] {
    width: auto;
    flex: 0 0 auto;
    padding: 0;
    max-width:calc(100% - 4rem);
  }

  header.infobar nav[aria-label='breadcrumb'] ul {
    padding: 0 1rem;
  }

  header.infobar nav[aria-label='breadcrumb'] ul li {
    display: inline-block;
  }

  header.infobar nav[aria-label='breadcrumb'] ul li + li::before {
    content: '›';
    display: inline-block;
    vertical-align: middle;
    width: 20px;
    text-align: center;
    color: var(--clr-breadcrum-icons);
    font-size: 2em;
    position: relative;
    top: -3px;
    padding-right: 3px;
  }

  header.infobar nav[aria-label='breadcrumb'] ul li a {
    display: inline-block;
    padding: 0.5rem;
  }
</style>
