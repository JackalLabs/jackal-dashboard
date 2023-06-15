<template>
  <PopupModal>
    <template v-slot:contents>
      <div
        aria-labelledby="redelegation-modal-header"
        class="redelegation-modal box"
        role="dialog"
      >
        <form>
          <h2 id="redelegation-modal-header">Redelegate</h2>
          <p>Current delegation: {{ props.currentDelegation }} $JKL</p>
          <div class="form-group">
            <label for="redelegation-amount">How much $JKL?</label>
            <input id="redelegation-amount" v-model="amount" type="text" />
          </div>
          <div class="form-group">
            <label for="redelegation-target">To which validator?</label>
            <select id="redelegation-target" v-model="selectedValidator">
              <option
                v-for="(val, index) in Object.values(
                  props.activeStore.getAllValidators()
                )"
                :key="index"
                :value="val.operatorAddress"
              >
                <component :is="miscSvgList.starSolid" v-if="val.stakedWith" />
                <span>{{ val.description.moniker }}</span>
              </option>
            </select>
          </div>
          <div class="button-bar">
            <button
              class="primary-btn"
              type="button"
              @click="submitRedelegation"
            >
              Submit
            </button>
            <button
              class="primary-btn"
              type="button"
              @click="props.func(null, null)"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </template>
  </PopupModal>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'
  import PopupModal from '@/components/Modals/PopupModal.vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { miscSvgList } from '@/helpers/globals'

  const props = defineProps<{
    activeStore: IPseudovuex
    currentDelegation: string
    selectedValidator: string
    func: any
  }>()
  const amount = ref('')
  const selectedValidator = ref(props.selectedValidator)

  function submitRedelegation() {
    const finalAmt = Number(amount.value) * 1000000
    props.func(selectedValidator.value, finalAmt)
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
