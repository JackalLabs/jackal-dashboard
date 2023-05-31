<template>
  <div class="box used">
    <h2>
      Storage Used
      <router-link :to="'/billing'" class="tooltip-container diminutive">
        <span aria-hidden="true" class="icon">
          <component :is="miscSvgList.bill" />
        </span>
        <span class="tooltip-content">Upgrade Storage</span>
      </router-link>
    </h2>

    <div aria-hidden="true" class="outerbar mt">
      <div
        :style="{ width: Math.max(Math.floor(used / bought), 3) + '%' }"
        class="innerbar"
      />
    </div>
    <p class="diminutive">
      <span>{{ formatFileSize(used) }}</span>
      <span class="sr-only"> of </span><span aria-hidden="true">/</span>
      <span>{{ formatFileSize(bought) }}</span>
    </p>
    <p>
      <span class="expires"
        ><span>Expires</span>
        <span>{{ endDate(props.activeStore.usage.end) }}</span></span
      >
    </p>
  </div>
</template>

<script lang="ts" setup>
  import { computed, onMounted } from 'vue'
  import { formatFileSize } from '@/helpers/util'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { miscSvgList } from '@/helpers/globals'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  const used = computed(() => props.activeStore.usage.spaceUsed / 3)
  const bought = computed(() => props.activeStore.usage.spaceAvailable / 3)

  function endDate(end?: Date) {
    if (end) {
      const endStamp = new Date(end)
      return endStamp.toLocaleString('default', {
        year: 'numeric',
        month: 'long',
        day: '2-digit'
      })
    } else {
      return '0000 00 00'
    }
  }

  onMounted(() => {
    props.activeStore.setUsage()
  })
</script>

<style lang="scss" scoped></style>
