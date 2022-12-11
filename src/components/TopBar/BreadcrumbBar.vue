<template>
  <div class="app-breadcrumb">
    <nav aria-label="Breadcrumb">

      <ul>
        <li
          v-for="(name, index) in location"
          :key="index"
        > <a href="#" @click="newLoc(name)">{{ name }}</a></li>
<!--        <li><a href="#">ADD</a></li>-->
<!--        <li><a href="#">the bread crumbs</a></li>-->
<!--        <li><a href="#">here</a></li>-->
      </ul>
      <button type="button">
        <SettingsIcon/>
        <span class="sr-only">Options</span>
      </button>
      <div id="settingspopup" class="popup">
      </div>
    </nav>
  </div><!-- /.app-breadcrumb -->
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

<style scoped lang="scss">

.wallet {
  // background: #040D21;
  // border: 2px solid #19202E; both in App.vue for lightmode toggle
  border-radius: 16px;
  display: flex;
  align-items: center;
  padding: 0 1rem;
}
.wallet-icon{
  margin-right: 1rem;
  display: flex;
  align-items: center;
}

.breadcrumbs {
  width: calc(100% - 90px);
  display: flex;
  align-items: center;
  // background: #0B152C;
  border-radius: 14px;
  gap: 10px;
  padding-left: 20px;
}

.crumb > span {
  cursor: pointer;
  color: #757B87;
  font-weight: bold;
}

.crumb > span:hover {
  text-decoration: underline;
}

.crumb::after {
  content: ">";
  margin-left: 10px;
  color: #09848a;
  font-weight: bold;
  font-family: Poppins;
  text-decoration: none;

}

.crumb:last-child::after {
  content: "";
}
</style>
