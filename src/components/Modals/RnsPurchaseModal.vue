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

input:focus {
  border-color:var(--clr-nav-curr-bg);
}

.registration-modal {
  display:block;
  width:auto;
  min-width:0;
  height:auto;
  min-height:0;
  position:fixed;
  top:50%;
  left:50%;
  transform:translateX(-50%) translateY(-50%);
  padding:1rem;
}

.registration-modal form br {display:none;}
.registration-modal form {
  padding:1rem;
  width:auto;
  height:auto;
}
.registration-modal form label, 
.registration-modal form input {
  border:.5rem solid #0000;
  display:block;
  width:100%;
}
.registration-modal form input {margin-bottom:1rem;color:var(--clr-app-bg)}

.registration-modal form button {
  background:var(--clr-teal);
  color:var(--clr-white);
  padding:.5rem 1rem;
  display:inline-block;
  margin:.5rem;
  border-radius:.25rem;
  margin-top:3rem;
}

.registration-modal form input:focus {
  box-shadow:none;
  background:var(--clr-nav-curr-bg);
  outline:3px solid var(--clr-white);
}

.registration-modal form button:hover,
.registration-modal form button:focus {               
  box-shadow:none;
  outline:3px solid var(--clr-white);
  
}

</style>
