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
/** BREAD **/
header.infobar nav[aria-label="breadcrumb"] {
  width:auto;
  flex: 0 0 auto;
  padding: 1rem 0 0;
}
header.infobar nav[aria-label="breadcrumb"] ul {
  padding: 0 1rem;
}
header.infobar nav[aria-label="breadcrumb"] ul li {
  display: inline-block;
}
header.infobar nav[aria-label="breadcrumb"] ul li + li::before {
  content: "›";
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
header.infobar nav[aria-label="breadcrumb"] ul li a {
  display: inline-block;
  padding: 0.5rem;
}

</style>
