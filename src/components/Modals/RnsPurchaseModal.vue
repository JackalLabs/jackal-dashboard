<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="registration-modal-header"
        class="registration-modal box"
        role="dialog"
      >
        <form>
          <h2 id="registration-modal-header">Notice</h2>
          <p>
            Only alphanumeric characters, and the - or _ charaters are permitted
            in RNS addresses. Any noncompliant characters will be automatically
            removed upon submission.
          </p>
          <div class="form-group">
            <label for="registration-name">What Name?</label>
            <input type="text" id="registration-name" v-model="rnsValues.name" />
          </div>
          <div class="form-group">
            <label for="registration-years">For How Many Years?</label>
            <input type="text" id="registration-years" v-model="rnsValues.years" />
          </div>
          <div class="button-bar">
            <button
              class="primary-btn"
              type="button"
              @click="submitRegistration"
            >
              Register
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
  import type { IRnsRegistrationItem } from 'jackal.js'

  const props = defineProps<{ func: any }>()

  interface IRnsValuesData {
    name: string
    years: string
  }

  const rnsValues: IRnsValuesData = {
    name: '',
    years: ''
  }

  function submitRegistration() {
    const final: IRnsRegistrationItem = {
      nameToRegister: sanitizeRnsPurchase(rnsValues.name),
      yearsToRegister: Number(rnsValues.years) || 1,
      data: '{}'
    }
    props.func(final)
  }

  function sanitizeRnsPurchase(rns: string) {
    const cleanRns = rns.replace(/ /g, '_').replace(/[^\w-]/g, '')
    return cleanRns
  }
</script>

<style lang="scss">
  .registration-modal br {
    display: none;
  }

  .registration-modal p {font-size:1rem;line-height:1.5;}

</style>
