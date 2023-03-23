<template>
  <div
    class="storageusedbar"
    tabindex="0"
  >
    <span>Storage Used:</span>
    <div class="outerbar mt">
      <div class="innerbar" :style="
      { width: Math.floor(props.activeStore.usage.spaceUsed / totalSpace * 100) + '%' }"
      ></div>
    </div>
    <div>{{fileSize(props.activeStore.usage.spaceUsed)}} / {{fileSize(totalSpace)}}</div>
    <div>{{endDate === 0 ? 'Free Trial' : `Ends in ${Math.floor(endDate / 15709)} days`}}</div>
    <router-link
        :to="'/billing'"
      >
        <button
     class="primary-btn mt"
     >
     Buy Storage
     </button>
      </router-link>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatFileSize } from '@/helpers/util'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

const totalSpace = computed(() => props.activeStore.usage.spaceUsed + props.activeStore.usage.spaceAvailable)
const endDate = computed(() => Number(props.activeStore.usage.end) || 0)

function fileSize(size: number) {
  return formatFileSize(size)
}
</script>

<style scoped lang="scss">
.outerbar{
  background-color: white;
  width: 100%;
  height: 10px;
  border-radius: 10px;
  overflow: hidden;
}
.innerbar{
  background-color: #078286;
  // width: 40%;
  height: 100%;
}

.primary-btn{
  padding: 10px 1rem;
  border-radius: 14px;
  // border: 1px solid #040D21; in app.vue
  background-color: #078286;
  color: #FFFFFF;
  font-weight: bold;
}

.primary-btn:hover {
  cursor: pointer;
  // background-color: #0B152C; in appvue
  border: 1px solid #078286;
}

.mt {
  margin-top: 10px;
}
</style>
