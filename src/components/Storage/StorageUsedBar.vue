<template>
  <div class="storageusedbar box">
    <h2>
      <router-link
        :to="'/billing'"
        class="tooltip"
      >
        Storage Used
        <span class="icon" aria-hidden="true">
          <component :is="miscSvgList.bill" />
        </span>
        <span class="tooltip-text">Upgrade Storage</span>
      </router-link>
    </h2>
    <div class="outerbar mt">
      <div class="innerbar" :style="
      { width: Math.max(Math.floor(used / bought), 3) + '%' }"
      />
    </div>
    <p class="expires"><span>Expires</span> <span>{{ endDate(props.activeStore.usage.end) }}</span></p>
    <p><span>{{formatFileSize(used)}}</span> / <span>{{formatFileSize(bought)}}</span></p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { formatFileSize } from '@/helpers/util'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { miscSvgList } from '@/helpers/globals'

const props = defineProps<{ activeStore: IPseudovuex }>()

const used = computed(() => props.activeStore.usage.spaceUsed / 3)
const bought = computed(() => props.activeStore.usage.spaceAvailable / 3)

function endDate (end?: Date) {
  if (end) {
    const endStamp = new Date(end)
    return endStamp.toLocaleString('default', { year: 'numeric', month: 'long', day: '2-digit' })
  } else {
    return '0000 00 00'
  }
}

onMounted(() => {
  props.activeStore.setUsage()
})

</script>

<style lang="scss">
.outerbar {display:block; width:100%; height:10px;background:rgba(255,255,255,.2); border-radius:10px;overflow:hidden}
.innerbar {display:block; width:100%; height:10px;background:var(--clr-blue-tiffany);}

// .billingtooltip {
//   height: 1rem;
//   width: 1rem;
//   position: relative;
//   display: inline-block;
// }
// .icon svg {
//   width: 100%;
//   height: 100%;
// }
// /* Tooltip text */
// .billingtooltip .billingtooltiptext {
//   visibility: hidden;
//   width: 120px;
//   background-color: black;
//   color: #fff;
//   text-align: center;
//   padding: 5px 0;
//   border-radius: 6px;

//   /* Position the tooltip text - see examples below! */
//   position: absolute;
//   z-index: 1;
// }
// /* Show the tooltip text when you mouse over the tooltip container */
// .billingtooltip:hover .billingtooltiptext {
//   visibility: visible;
// }
// .billingtooltip .billingtooltiptext {
//   top: -5px;
//   right: 105%;
// }



// .outerbar{
//   background-color: white;
//   margin-bottom: 10px;
//   width: 100%;
//   height: 10px;
//   border-radius: 10px;
//   overflow: hidden;
// }
// .innerbar{
//   background-color: #078286;
//   // width: 40%;
//   height: 100%;
// }

// .primary-btn{
//   padding: 10px 1rem;
//   border-radius: 14px;
//   // border: 1px solid #040D21; in app.vue
//   background-color: #078286;
//   color: #FFFFFF;
//   font-weight: bold;
// }

// .primary-btn:hover {
//   cursor: pointer;
//   // background-color: #0B152C; in appvue
//   border: 1px solid #078286;
// }

// .mt {
//   margin-top: 10px;
// }</style>
