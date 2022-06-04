<template>
<div id="loading">
  <div class="mosaic-loader">
    <template v-for="(_, index1) in count" :key="index1" >
      <div v-for="(_, index2) in count" :key="index2" class="cell" :class="'d-' + (index1 + index2)" ></div>
    </template>
  </div>
</div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Loading',
  data: () => ({
    count: 4
  })
})
</script>

<style scoped lang="scss">
$--p-1: #d4aee0;
$--p-2: #8975b4;
$--p-3: #64518a;
$--p-4: #565190;

$--b-1: #44abac;
$--b-2: #2ca7d8;
$--b-3: #1482ce;
$--b-4: #05597c;

$--g-1: #b2dd57;
$--g-2: #57c443;
$--g-3: #05b853;
$--g-4: #19962e;

$--y-1: #fdc82e;
$--y-2: #fd9c2e;
$--y-3: #d5385a;
$--y-4: #911750;

$--s-1: #d9d9d9;
$--s-2: #9e9e9e;
$--s-3: #666666;
$--s-4: #2b2b2b;

$colors: (
$--p-1,
$--p-2,
$--p-3,
$--p-4,
$--b-1,
$--b-2,
$--b-3,
$--b-4,
$--g-1,
$--g-2,
$--g-3,
$--g-4,
$--y-1,
$--y-2,
$--y-3,
$--y-4,
);

#loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  margin: 0;
  font-family: 'Poppins';
  font-weight: 300;
  font-size: 24px;
  background: $--s-4;
}

.mosaic-loader {
  --cell-size: 64px;
  --cell-spacing: 1px;
  --border-width: 1px;
  --cells: 4;
  --total-size: calc(var(--cells) * (var(--cell-size) + 2 * var(--cell-spacing)));

  display: flex;
  flex-wrap: wrap;
  width: var(--total-size);
  height: var(--total-size);

> .cell {
  --cell-color: white;
  flex: 0 0 var(--cell-size);
  margin: var(--cell-spacing);
  background-color: transparent;
  background-image: url('/favicon.png');
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center center;
  box-sizing: border-box;
  border: var(--border-width) solid var(--cell-color);

  animation: 1.5s ripple ease infinite;

  $delays: (2 * 4) - 2;
@for $i from 1 through $delays {
&.d-#{$i} {
  animation-delay: $i * 100ms;
}
}

@for $i from 1 through length($colors) {
&:nth-child(#{$i}) {
  --cell-color: #{nth($colors, $i)};
}
}
}
}

@keyframes ripple {
  0% {
    background-color: transparent;
  }

  30% {
    background-color: var(--cell-color);
  }

  60% {
    background-color: transparent;
  }

  100% {
    background-color: transparent;
  }
}
</style>
