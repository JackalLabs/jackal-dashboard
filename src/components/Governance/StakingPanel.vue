<template>
  <div class="card">
    <h2>{{ props.panelLabel }}</h2>
    <p><span class="big">{{ props.jklAmount }}</span> JKL</p>
    <p>
      <span v-if="props.usd" class="dollar-value">${{ props.usd }}</span>
      <span class="dollar-value">$ 25 for test</span>
    </p>
    <div class="button-bar">
        <button
          v-if="props.buttonFunc"
          :style="{}"
          @click="props.buttonFunc">
          {{ props.buttonLabel }}
        </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  panelLabel: string,
  jklAmount: string,
  usd: number,
  panelColor: string,
  buttonLabel: string,
  buttonFunc: any
}>()
</script>

<style lang="scss" >
// .card {
//   h2.card {}
//   p.token-amount {}
//   p.token-amount {}
//   .button-bar {}
// }
.tile {border:none;}
.card {
  position:relative;
  text-align:left;
  padding:1rem;
  border-radius:.5rem;
  background:rgba(130,224,155, 0.2);
  color:var(--clr-gray-cadet);
  height:100%;
  line-height: 1;
  vertical-align: baseline;
}
.card h2,
.card p {
  padding:0;
  margin:0;
  font-size:18px;
  font-size:1.125rem;
  line-height: 1;
  border:none;
}
.card p span.big {
  font-weight:600;
  font-size:30px;
}

.button-bar {
  display:block;
  text-align:right;
}
.card button {
  border-color:transparent;
  outline-color:transparent;
  padding:.25em 1em;
  border-radius: 7px;
}

.tile:nth-child(2) .card {
  background:rgba(63, 87, 179, 0.2);
}
.tile:nth-child(2) .card .button-bar button {
    background:rgba(63, 87, 179, 1);
    color:var(--clr-white);
  }

.tile:nth-child(3) .card {
  background:rgba(240,158,88, 0.2);
}
.tile:nth-child(3) .card .button-bar button {
  background:var(--clr-brown-sandy);
  color:var(--clr-white);
}



</style>
