<template>
  <div class="info-panel" :style="{ 'background': panelColor }">
    <p>{{ panelLabel }}</p>
    <p class="token-amount">{{ jklAmount }} <span>JKL</span></p>
    <div class="bottom">
      <p v-if="usd" class="dollar-value">${{ usd }}</p>
      <button
        v-if="buttonLabel"
        class="primary-btn info-panel-btn"
        :style="{}"
        @click="buttonFunc">
        {{ buttonLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">

defineProps({
  panelLabel: { type: Number, required: true },
  jklAmount: { type: String, required: true },
  usd: { type: Number, required: false },
  panelColor: { type: String, required: false },
  buttonLabel: { type: String, required: false },
  buttonFunc: { type: Function, required: false }
})
</script>

<style lang="scss" scoped>
button {
  height: 64px;
  border: 0;
  background: none;
  box-shadow: none;
  border-radius: 14px;
  border: 1px solid transparent;
  padding: 1rem;
  display: grid;
  grid-template-columns: 50px 1fr;
  align-items: center;
}
button:hover {
  background: lighten(#6b717f, 15%);
}

</style>
