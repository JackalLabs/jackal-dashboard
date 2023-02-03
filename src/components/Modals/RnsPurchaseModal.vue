<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="registration-modal">
        <form>
          <label for="registration-name">What Name?</label>
          <br />
          <input id="registration-name" v-model="rnsValues.name">
          <br />
          <label for="registration-years">For How Many Years?</label>
          <br />
          <input id="registration-years" v-model="rnsValues.years">
          <br />
          <button type="button" @click="submitRegistration">Register</button>
          <button type="button" @click="props.func(null)">Cancel</button>
        </form>
      </div>
    </template>
  </PopupModal>
</template>

<script setup lang="ts">
import PopupModal from '@/components/Modals/PopupModal.vue'
import type { IRnsRegistrationItem } from 'jackal.js/dist/interfaces'

const props = defineProps<{ func: any }>()

interface IRnsValuesData {
  name: string,
  years: string
}
const rnsValues: IRnsValuesData = {
  name: '',
  years: ''
}

function submitRegistration () {
  const final: IRnsRegistrationItem = {
    nameToRegister: rnsValues.name,
    yearsToRegister: Number(rnsValues.years) || 1,
    data: "{}"
  }
  props.func(final)
}
</script>

<style lang="scss">
.registration-modal {
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
form {
  background: var(--clr-independence);
  height: 400px;
  width: 300px;
}
</style>
