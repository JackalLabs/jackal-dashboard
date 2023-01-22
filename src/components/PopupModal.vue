<template>
  <div class="popup">
    <div class="popup-container">
        <slot name="contents"/>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss">
.popup {
  position: absolute;
  top: 0;
  left: 0;
  background: #040d2185;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  color: #cdcdcd;
}

.popup-container {
  height: 95vh;
  width: 95vw;
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.33);
  transition: all 0.3s ease;
  font-family: Helvetica, Arial, sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
}
.popup-container * {
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-popup {
  position: absolute;
  top: 0;
  right: 0;
  margin-top: 6px;
  margin-right: 14px;
  font-weight: 800;
  font-size: 19px;
}
</style>
