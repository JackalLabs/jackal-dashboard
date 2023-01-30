<template>
  <div class="preview-popup">
    <PopupModal>
      <template v-slot:contents>
<!--        TODO put purchase logic here-->
          <button @click="props.func">btn</button>
      </template>
    </PopupModal>
  </div>
</template>

<script setup lang="ts">
import PopupModal from '@/components/PopupModal.vue'

const props = defineProps<{ func: any }>()
</script>

<style lang="scss">
object {
  height: 95vh;
  width: 95vw;
}
</style>
