<template>
<div class="alpha">
  <button @click="func2">Reattempt Init</button>
  <button @click="func3">Reset Viewing Key</button>
  <button @click="func5">View Contents</button>
  <button @click="func6">Hard Reset</button>
</div>
</template>

<script>
export default {
  name: "Alpha",
  props: ['func2', 'func3','func5', 'func6'],
}
</script>

<style scoped>

</style>