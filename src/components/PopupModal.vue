<template>
  <div class="generic-modal">
    <div class="">
        <slot name="contents"/>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss">
.generic-modal {background:rgba(0,0,0,.8); position:fixed; z-index: 9; left:0; top:0; width:100%; height:100%;}
.generic-modal * {display:block; width:70%; height:70%; position:absolute; top:0; left:0; transform:translateX(-50%) translateY(-50%); }
// .popup {
//   position: absolute;
//   top: 0;
//   left: 0;
//   background: #040d2185;
//   width: 100vw;
//   height: 100vh;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 20;
//   color: #cdcdcd;
// }

// .popup-container {
//   height: 95vh;
//   width: 95vw;
//   border-radius: 2px;
//   box-shadow: 0 2px 8px rgba(0, 0, 0, 0.33);
//   transition: all 0.3s ease;
//   font-family: Helvetica, Arial, sans-serif;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }
// .popup-container * {
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }

// .close-popup {
//   position: absolute;
//   top: 0;
//   right: 0;
//   margin-top: 6px;
//   margin-right: 14px;
//   font-weight: 800;
//   font-size: 19px;
// }
</style>
