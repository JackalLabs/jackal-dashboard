<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="undelegation-modal box" role="dialog" aria-labelledby="undelegation-modal-header">
        <form>
          <h2 id="ndelegation-modal">Undelegate</h2>
          <p>
            Current delegation: {{ props.currentDelegation }} $JKL
          </p>
          <div class="form-group">
            <label for="undelegation-amount">How much $JKL?</label>
            <input type="text" id="undelegation-amount" v-model="amount">
          </div>
          <div class="button-bar">
            <button type="button" class="primary-btn" @click="submitUndelegation">Submit</button>
            <button type="button" class="primary-btn" @click="props.func(null)">Cancel</button>
          </div>
        </form>
      </div>
    </template>
  </PopupModal>
</template>

<script setup lang="ts">
import PopupModal from '@/components/Modals/PopupModal.vue'
import { ref } from 'vue'

const props = defineProps<{ currentDelegation: string, func: any }>()
const amount = ref('')

function submitUndelegation () {
  const final = Number(amount.value) * 1000000
  props.func(final)
}
</script>

<style lang="scss"></style>
