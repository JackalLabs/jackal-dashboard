<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="undelegation-modal-header"
        class="undelegation-modal box"
        role="dialog"
      >
        <form>
          <h2 id="ndelegation-modal">Undelegate</h2>
          <p>Current delegation: {{ props.currentDelegation }} $JKL</p>
          <div class="form-group">
            <label for="undelegation-amount">How much $JKL?</label>
            <input id="undelegation-amount" v-model="amount" type="text" />
          </div>
          <div class="button-bar">
            <button
              class="primary-btn"
              type="button"
              @click="submitUndelegation"
            >
              Submit
            </button>
            <button class="primary-btn" type="button" @click="props.func(null)">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import { ref } from 'vue'

  const props = defineProps<{ currentDelegation: string; func: any }>()
  const amount = ref('')

  function submitUndelegation() {
    const final = Number(amount.value) * 1000000
    props.func(final)
  }
</script>

<style lang="scss"></style>
