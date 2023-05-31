<template>
  <div class="toggle-btn">
    <span>Monthly</span>
    <label class="switch">
      <input
        ref="billedAnnually"
        :checked="data.billedAnnually.value"
        type="checkbox"
        @click="toggleAnnual"
      />
      <span class="slider round"></span>
    </label>
    <span>Annually</span>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    billedAnnually: Ref<boolean>
  }

  const data: IDataStore = {
    billedAnnually: ref(props.activeStore.getStorageBilling())
  }

  function toggleAnnual() {
    props.activeStore.setStorageBilling(!data.billedAnnually.value)
    data.billedAnnually.value = !data.billedAnnually.value
  }
</script>

<style lang="scss">
  .toggle-btn {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .switch {
    position: relative;
    display: inline-block;
    width: 50px;
    height: 23px;
  }

  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  .slider:before {
    position: absolute;
    content: '';
    height: 15px;
    width: 15px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  input:checked + .slider {
    background-color: #078286;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px #078286;
  }

  input:checked + .slider:before {
    -webkit-transform: translateX(26px);
    -ms-transform: translateX(26px);
    transform: translateX(26px);
  }

  .slider.round {
    border-radius: 25px;
  }

  .slider.round:before {
    border-radius: 50%;
  }
</style>
