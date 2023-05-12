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
            <input id="registration-name" v-model="rnsValues.name" />
          </div>
          <div class="form-group">
            <label for="registration-years">For How Many Years?</label>
            <input id="registration-years" v-model="rnsValues.years" />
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
  import type { IRnsRegistrationItem } from 'jackal.js/dist/interfaces'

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

  .registration-modal {
    display: block;
    width: auto;
    min-width: 0;
    height: auto;
    min-height: 0;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    padding: 1rem;
  }

  .registration-modal form {
    background: var(--clr-independence);
    color: var(--clr-white);
    padding: 1rem;
    border-radius: 0.5rem;
    height: auto;
    width: auto;
  }

  .registration-modal form label {
    display: block;
    width: 100%;
    margin: 0 0 0.5rem;
  }

  .registration-modal form input {
    display: block;
    width: 100%;
    background: var(--clr-independence);
    border: 2px solid var(--clr-white);
    transition: 0.25s;
    color: var(--clr-white);
    border-radius: 0.25rem;
    padding: 0 0.5rem;
    margin: 0 0 1rem;
  }

  .registration-modal form button {
    background: var(--clr-teal);
    color: var(--clr-white);
    padding: 0.5rem 1rem;
    display: inline-block;
    border-radius: 0.25rem;
    border: 2px solid #0000;
    transition: 0s;
  }

  .registration-modal form button + button {
    margin-left: 0.5rem;
  }

  .registration-modal form button:focus {
    box-shadow: none;
    border-color: var(--clr-white);
    transition: 0.25s;
  }

  .registration-modal form input:focus,
  .registration-modal form input:hover {
    background-color: var(--clr-white);
    border-color: var(--clr-white);
    color: var(--clr-app-bg);
    outline: none;
    box-shadow: none;
  }
</style>
