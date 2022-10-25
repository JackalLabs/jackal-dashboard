<template>
<div class="tagged">
  <div v-if="true" class="new-user-prompt">
    <h3>Hello there, looks like you are new here!</h3>
    <button @click="createAccount">Create Account</button>
    <button @click="togglePricing(true)">Show Pricing</button>
    <PricingModule
      tabindex="0"
      @keydown.esc="togglePricing(false)"
      v-if="showPricing"
      v-on:closePricing="togglePricing(false)"
    />
  </div>
</div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import PricingModule from '@/components/PricingModule.vue'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

@Options({
  components: {
    PricingModule
  },
  props: {},
  data: () => ({
    // activeStore: getStore() as IPseudovuex,
    showPricing: true
  })
})
export default class Tagged extends Vue {}
</script>

<style scoped lang="scss">

</style>
