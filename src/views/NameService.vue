<template>
<div class="tagged">
  <p>RNS</p>
  <ul>
    <li v-for="(rns, index) in ownedRns" :key="index">{{ rns }}</li>
  </ul>
</div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import IRnsItem from '@/interfaces/IRnsItem'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { getStore } from '@/pseudovuex'

@Options({
  props: {},
  data: () => ({
    activeStore: getStore() as IPseudovuex
  }),
  methods: {},
  computed: {
    async ownedRns () {
      return (await this.activeStore.globalRns.findExistingNames()).map((rns: IRnsItem) => rns.name)
    }
  }
})
export default class RNS extends Vue {}
</script>

<style scoped lang="scss">

</style>
