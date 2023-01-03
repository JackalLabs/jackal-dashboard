<template>
  <div class="card">
    <h2>{{ panelLabel }}</h2>
    <p><span class="big">{{ jklAmount }}</span> JKL</p>
    <p>
      <span v-if="usd" class="dollar-value">${{ usd }}</span>
      <span class="dollar-value">$ 25 for test</span>
    </p>
    <div class="button-bar">
      <button
        v-if="buttonLabel"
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

<style lang="scss" >
// .card {
//   h2.card {}
//   p.token-amount {}
//   p.token-amount {}
//   .button-bar {}
// }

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
