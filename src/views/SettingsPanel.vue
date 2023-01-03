<template>
<div class="tagged">
  <p>Tagged</p>
</div>
</template>

<script setup lang="ts">


import IRnsItem from '@/interfaces/IRnsItem'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { ref, Ref } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()
const emit = defineEmits(['notification'])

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
async function allOwnedRns () {
  return (await props.activeStore.globalRns.findExistingNames()).filter((rns: IRnsItem) => rns.name !== this.activeStore.primaryRns)
}
</script>

<style scoped lang="scss">

</style>
