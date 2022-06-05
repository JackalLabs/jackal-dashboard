<template>
  <LeftMenu current="0"/>
  <router-view />
  <RightMenu />
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import LeftMenu from '@/components/LeftMenu.vue'
import RightMenu from '@/components/RightMenu.vue'

@Options({
  components: {
    LeftMenu,
    RightMenu
  }
})
export default class App extends Vue {}
</script>

<style lang="scss">
html body {
  margin: 0;
  padding: 0;
}

@font-face {
  font-family: "Poppins";
  src: local("Poppins"),
   url(./assets/fonts/Poppins/Poppins-Regular.ttf) format("truetype");
}

@font-face {
  font-family: "PoppinsSemi";
  src: local("PoppinsSemi"),
   url(./assets/fonts/Poppins/Poppins-Medium.ttf) format("truetype");
}

#app {
  font-family: Poppins;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  background: #040D21;
  height: 100vh;
  width: 100vw;
  color: #C0C5CE;

  display: grid;
  grid-template-columns: 258px 1fr 352px;
  overflow-x: hidden;
  overflow-y:hidden;
  height: 100vh;
}

button {
  font-family: PoppinsSemi;
  font-size: medium;
  cursor: pointer;

}
</style>
