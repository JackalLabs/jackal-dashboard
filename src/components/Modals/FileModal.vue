<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="file-modal">
        <object
          v-outside="dismiss"
          :data="props.dataUrl"
        />
      </div>
    </template>
  </PopupModal>
</template>

<script setup lang="ts">
import PopupModal from '@/components/Modals/PopupModal.vue'
const props = defineProps<{ dataUrl: string }>()

const emit = defineEmits(['dismiss'])

function dismiss () {
  console.log('dismiss triggered')
  emit('dismiss')
}
</script>

<style lang="scss"></style>
