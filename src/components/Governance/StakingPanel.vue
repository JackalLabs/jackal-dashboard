<template>
  <div class="a-stake-container">
    <h2>{{ panelLabel }}</h2>
    <p class="token-amount">{{ jklAmount }} <span>JKL</span></p>
    <p class="bottom">
      <span v-if="usd" class="dollar-value">${{ usd }}</span>
      <button
        v-if="buttonLabel"
        class="primary-btn info-panel-btn"
        :style="{}"
        @click="buttonFunc">
        {{ buttonLabel }}
      </button>
    </p>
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

.a-stake-container {
  padding-bottom:2rem;
  text-align:left;
  padding:1rem 1rem 3rem;
  border-radius:14px;
  background:rgba(130,224,155, 0.2);
  position:relative;
  h2, p {
    padding:0;
    margin:0;
  }
  button {
    position:absolute; 
    bottom:14px; 
    right:14px;

    border-color:transparent; 
    outline-color:transparent;

    padding:.25em 1em;
    border-radius: 7px;
  
  }
   
}
ul.tiles {
  padding:0;
  margin:0;
  text-align:left;
}
li:nth-of-type(2) .a-stake-container{
  background:rgba(63, 87, 179, 0.2);
  button {
    background:rgba(63, 87, 179, 1);
  }
}
li:nth-of-type(3) .a-stake-container{
  background:rgba(008,180,178, 0.2);
  button {
    background:rgba(008,180,178, 1);
    color:var(--clr-black-fogra);
  }
}
[curr-mode='light'] .a-stake-container {
  opacity:.8;
}

.a-stake-container .token-amount {
  font-size:30px;
  font-weight: 600;
  line-height:45px;
}
.a-stake-container .token-amount span {
  font-size:18px;
  font-weight: 400;
  line-height:27px;
  display:inline;
}

// .a-stake-container button {
//   background:inherit;;
//   color:inherit;
//   padding:0 1em;
 
// }

// .a-stake-container .primary-btn.info-panel-btn {
//   border-radius: .5em;
//   // background:rgba(240, 88, 152, 1);
//   color:inherit;
//   padding:0 1em;
//   outline:1px solid white;
   
//   font-family:"Poppins", sans-serif;
//   font-weight: 600;
//   font-size:14px;
//   line-height:1.5;
  
//   // outline:2px solid rgba(240, 88, 152, 1);
//   // border:2px solid rgba(240, 88, 152, 1);
//   transition:.3s ease;
  
//   position:absolute;
//   bottom:1rem;
//   right:1rem;
// }

// .a-stake-container .primary-btn.info-panel-btn:hover,
// .a-stake-container .primary-btn.info-panel-btn:focus {
//   // border-color:var(--clr-white) !important;
//   // outline-color:var(--clr-black-fogra) !important;
// }
// [curr-mode='light'] .a-stake-container:nth-of-type(1){
//   // background:rgba(240,158,088, 1);
//   color:var(--clr-black-fogra);
// }
// .a-stake-container:nth-of-type(2){
 
// }
// [curr-mode='light'] .a-stake-container:nth-of-type(2){
//   // background:rgba(63, 87, 179, 1);
//   .primary-btn.info-panel-btn{border:2px solid #A5B2C8}
// }

// .a-stake-container:nth-of-type(2) .primary-btn.info-panel-btn {
//   background:rgba(63, 87, 179, 1);
//   outline-color:rgba(63, 87, 179, 1);
//   border-color:rgba(63, 87, 179, 1);
//   color:inherit;

// }

// .a-stake-container:nth-of-type(3){
  
// }
// [curr-mode='light'] .a-stake-container:nth-of-type(3){
//   background:rgba(130,224,155, 1);
//   color:var(--clr-black-fogra);
//   .primary-btn.info-panel-btn{border:2px solid #0C3A3A}
// }


// .a-stake-container:nth-of-type(3) .primary-btn.info-panel-btn {
//   background:rgba(130,224,155, 1);
//   outline-color:rgba(130,224,155, 1);
//   border-color:rgba(130,224,155, 1);
//   color:var(--clr-black-fogra);
// }

</style>
