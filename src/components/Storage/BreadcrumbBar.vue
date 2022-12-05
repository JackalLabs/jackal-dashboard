<template>
  <div class="breadcrumbs">
    <div
      class="crumb"
      v-for="(stem, index) in location"
      :key="index"
      @click="newLoc(index)"
    >
      <span> {{ stem }} </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { computed } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

const location = computed(() => ['Home', 'pictures', 'tuscany2018',])

// todo
function newLoc (index: number) {}
// async function newLoc (index: number) {
//   const path = props.activeStore.currDir?.getWhereAmI().slice(0, index + 1).toString()
//   await props.activeStore.setCurrDir(path, this.location[index])
// }
</script>

<style scoped lang="scss">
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
