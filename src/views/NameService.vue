<template>
<div class="tagged">
  <div class="column main-col">
    <div class="row main-row">
      <div class="main-div">
        <div class="ul-container">
          <div class="main-header">
            Retriever Name Service List
          </div>
          <ul>
            <li v-for="(rns, index) in existingNames" :key="index">{{ rns }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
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
    activeStore: getStore() as IPseudovuex,
    existingNames: ''
  }),
  methods: {
    recomputeExistingNames() {
      const storePromise = this.activeStore.globalRns.findExistingNames()
      storePromise.then((switchExistingNames: any) => {
        switchExistingNames = switchExistingNames.map((rns: IRnsItem) => rns.name)
        this.existingNames = switchExistingNames
      })
    }
  },
  mounted () {
    this.recomputeExistingNames()
  }
})
export default class RNS extends Vue {}
</script>

<style scoped lang="scss">
  .column {
    display: flex;
    flex-direction: column;
  }
  .main-col {
    height: 100%;
    width: 100%;
    justify-content: center;
  }
  .row {
    display: flex;
    flex-direction: row;
  }
  .main-row {
    width: 100%;
    justify-content: center;
  }
  .main-div {
    background-color: #0B152C;
    width: 40em;
    height: 20em;
    border-radius: 0.5em;
    padding: 1em;
    display: flex;
    flex-direction: column;
  }
  .ul-container {
    overflow: auto;
  }
  .main-header {
    font-size: 2em;
    color: white;
  }
</style>
