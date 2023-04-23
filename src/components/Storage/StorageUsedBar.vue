<template>
  <div
    class="storageusedbar box"
    tabindex="0"
  >
    <h2>
      Storage Plan
    </h2>
    <router-link
        :to="'/billing'"
        class="billingtooltip primary-btn"
      >
        <span class="icon" aria-hidden="true">
          <!-- <component :is="miscSvgList.bill" /> -->
        </span>
        <span class="billingtooltiptext">Upgrade Storage</span>
      </router-link>
    <p class="expires">Expires {{ endDate(props.activeStore.usage.end) }}</p>
    <p>{{formatFileSize(used)}} / {{formatFileSize(bought)}}</p>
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
aside .storageusedbar .primary-btn svg {
  display:none;
}

aside {
  justify-content: flex-start !important;
}

aside .box {
  margin-bottom: 1rem !important;
  width: 100%;
  padding:1rem;
}

aside .storageusedbar {
  color: #C4C9D4;
  line-height: 1.5;
  text-align: center;
  width: 100%;
  margin-top: 1rem;
}

aside .storageusedbar .primary-btn {
  display: block;
  padding: .5rem;
  margin-bottom:2rem !important;
}

aside .storageusedbar h2 {
  margin: 0.75rem 0.5rem 1.5rem;
  text-align: center;
  font-size: 18px;
  font-size: 1.125rem;
  padding-bottom: 0.5rem;
}


aside .storageusedbar .expires {color:var(--clr-white)}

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
