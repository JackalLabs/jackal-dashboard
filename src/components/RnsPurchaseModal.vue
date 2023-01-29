<template>
  <div class="preview-popup">
    <PopupModal>
      <template v-slot:contents>
          <object :data="props.dataUrl" />
      </template>
    </PopupModal>
  </div>
</template>

<script setup lang="ts">
import PopupModal from '@/components/PopupModal.vue'

const props = defineProps<{ dataUrl: string }>()
</script>

<style lang="scss">
object {
  height: 95vh;
  width: 95vw;
}
</style>
