<template>
<div class="alpha">
  <span>TBD</span>
<!--  <button @click="func2">Reattempt Init</button>-->
<!--  <button @click="func3">Reset Viewing Key</button>-->
<!--  <button @click="func5">View Contents</button>-->
<!--  <button @click="func6">Hard Reset</button>-->
</div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Alpha',
  props: {
    func2: Function,
    func3: Function,
    func5: Function,
    func6: Function
  }
})
</script>

<style scoped>

</style>
