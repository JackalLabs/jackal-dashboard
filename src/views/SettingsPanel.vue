<template>
<div class="tagged">
  <p>{{ data.jklBalance }}</p>
</div>
</template>

<script setup lang="ts">
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { ref } from 'vue'
import type { Ref } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  uploadingInProgress: Ref<boolean>,
  dragging: Ref<boolean>,
  jklBalance: Ref<string>
}
const data: IDataStore = {
  uploadingInProgress: ref(false),
  dragging: ref(false),
  jklBalance: ref(await props.activeStore.getJackalBalance())
}
</script>

<style scoped lang="scss">

</style>
