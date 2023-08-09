<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="registration-modal-header"
        class="registration-modal box"
        role="dialog"
      >
        <form>
          <div class="form-group">
            <label for="registration-years">Renew For How Many Years?</label>
            <input type="text" id="registration-years" v-model="rnsValues.years" />
          </div>
          <div class="button-bar">
            <button
              class="primary-btn"
              type="button"
              @click="submitRenewal"
            >
              Renew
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

  const props = defineProps<{ func: any }>()

  interface IRnsValuesData {
    years: string
  }

  const rnsValues: IRnsValuesData = {
    years: ''
  }

  function submitRenewal() {
    props.func(rnsValues.years)
  }
</script>

<style lang="scss">
  .registration-modal br {
    display: none;
  }
  .registration-modal p {
    font-size:1rem;
    line-height:1.5;
  }
</style>
