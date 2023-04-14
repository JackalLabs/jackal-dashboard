<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="undelegation-modal">
        <h4>Undelegate</h4>
        <p>
          Current delegation: {{ props.currentDelegation }} $JKL
        </p>
        <form>
          <label for="undelegation-amount">How much $JKL?</label>
          <br />
          <input id="undelegation-amount" v-model="amount">
          <br />
          <button type="button" @click="submitUndelegation">Submit</button>
          <button type="button" @click="props.func(null)">Cancel</button>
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

<style lang="scss">
  //.registration-modal br {
  //  display: none;
  //}
  //.registration-modal {
  //  display: block;
  //  width: auto;
  //  min-width: 0;
  //  height: auto;
  //  min-height: 0;
  //  position: fixed;
  //  top: 50%;
  //  left: 50%;
  //  transform: translateX(-50%) translateY(-50%);
  //  padding: 1rem;
  //}
  //.registration-modal form {
  //  background: var(--clr-independence);
  //  color: var(--clr-white);
  //  padding: 1rem;
  //  border-radius: .5rem;
  //  height: auto;
  //  width: auto;
  //}
  //.registration-modal form label {
  //  display:block;
  //  width:100%;
  //  margin:0 0 .5rem;
  //}
  //.registration-modal form input {
  //  display:block;
  //  width:100%;
  //  background: var(--clr-independence);
  //  border: 2px solid var(--clr-white);
  //  transition: .25s;
  //  color: var(--clr-white);
  //  border-radius: .25rem;
  //  padding: 0 .5rem;
  //  margin:0 0 1rem;
  //}
  //.registration-modal form button {
  //  background:var(--clr-teal);
  //  color:var(--clr-white);
  //  padding:.5rem 1rem;
  //  display:inline-block;
  //  border-radius:.25rem;
  //  border:2px solid #0000;
  //  transition:0s;
  //}
  //.registration-modal form button + button {
  //  margin-left:.5rem;
  //}
  //.registration-modal form button:focus {
  //  box-shadow:none;
  //  border-color:var(--clr-white);
  //  transition:.25s;
  //}
  //.registration-modal form input:focus,
  //.registration-modal form input:hover {
  //  background-color: var(--clr-white);
  //  border-color: var(--clr-white);
  //  color: var(--clr-app-bg);
  //  outline: none;
  //  box-shadow:none;
  //}
</style>
