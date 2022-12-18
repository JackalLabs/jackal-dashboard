<template>
  <nav class="app-nav" aria-label="Primary">
    <div :class="[!data.menuActive && 'no-left-menu']">
    
      <div class="box">
        
          <div class="logo">
            <JackalLogo v-if="data.menuActive" />
            <JackalHead v-else />
          </div>
         

          <ul>
            <li>
              <router-link
                :to="'/'"
                :class="[{ 'left-menu-active': '/' === current }]"
              >
                <span class="icon">
                  <HomeIcon/>
                </span>
                <span class="text">Home</span>
              </router-link>
            </li>
            <li>
              <router-link
                v-for="(item, index) in navOptions"
                :key="index"
                :to="item.path"
              >
                <span class="icon">
                  <component :is="navSvgList[item.icon]" />
                </span>
                <span class="text">
                  {{ item.label }}
                </span>
              </router-link>
            </li>
            <li>
              <button @click="toggleMenu" aria-pressed="false" id="navtoggle">
                <span class="icon">
                  <CollapseIcon />
                </span>
                <span class="text">Collapse</span>
              </button>
            </li>
            <li>
              <button @click="toggleLight" aria-label="Light Mode" aria-expanded="true">
                <span class="icon">
                  <LightModeIcon />
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { navOptions } from "@/helpers/listOptions";
import { navSvgList } from "@/helpers/globals";

import JackalLogo from "@/assets/svg/JackalLogo.vue";
import JackalHead from "@/assets/svg/JackalHead.vue";
import CollapseIcon from "@/assets/svg/CollapseIcon.vue";
import LightModeIcon from "@/assets/svg/LightModeIcon.vue";
import HomeIcon from "@/assets/svg/HomeIcon.vue";
import FolderIcon from "@/assets/svg/FolderIcon.vue";

interface IData {
  menuActive: boolean;
  dark: boolean;
}

const props = defineProps({
  current: { type: String, required: true },
});
const data: IData = {
  menuActive: true,
  dark: true,
};

// const emit = defineEmits(["toggleMenu"]);

function toggleMenu() {
  const ourtoggle = document.getElementById("navtoggle");
  const ourtogglestate = ourtoggle.getAttribute("aria-pressed");
  const ournav = document.getElementsByClassName("app-nav");
  if(ourtogglestate == "false"){
    ourtoggle.setAttribute('aria-pressed',"true");
    ournav[0].classList.add('collapse');
  }else{
    ourtoggle.setAttribute('aria-pressed',"false");
    ournav[0].classList.remove('collapse');
  }
}
function toggleLight() {
  if (document.documentElement.getAttribute("curr-mode") === "light") {
    document.documentElement.setAttribute("curr-mode", "dark");
  } else {
    document.documentElement.setAttribute("curr-mode", "light");
  }
  console.log(
    // "CURRENT MODE: " + document.documentElement.getAttribute("curr-mode")
  );
}

onMounted(() => {
  document.documentElement.setAttribute("curr-mode", "dark");
  // console.log(
  //   "CURRENT MODE: " + document.documentElement.getAttribute("curr-mode")
  // );
});
</script>


<style lang="scss">

.app-nav {
  flex: 0 0 256px;
  display: flex;
  height:100vh;
  z-index: 99999999999;
}
.app-nav.collapse {
  width: 3rem;
  flex: 0 0 3rem;
}
.app-body {
  flex: 1 1 calc(100% - 256px);
}

/************** leftmenu.vue **************/
/************** App Primary Navigation **************/


.app-nav .box {
  margin: 0;
  border-radius:0;
  height:100vh;
  position:fixed;
  top:0;
  left:0;
}

.logo {
  text-align: center;
  padding-top:1rem;
}
.logo svg {
  fill:#fafafa;
  margin-right:.5rem;
  width:auto;
  height:auto;
  display:inline-block;
  margin:0;
}
.app-container .app-nav ul {
  padding-bottom:200vh;
  height:100%;
  overflow-y: scroll;
}
.app-nav a,
.app-nav button {
  display: block;
  width:100%;
  text-align:left;
  padding: 1rem .5rem;
  margin: 0.5rem 0;
  border-radius: 0.5rem;
  transition: 0;
  overflow: hidden;
  background:none;
  border:none;
}
.app-nav.collapse .logo {
  width:3.5rem;
  overflow:hidden;
  padding-left:1rem;
}
[curr-mode="light"] .logo svg {
  fill:var(--clr-app-bg);
}



.app-nav.collapse a,
.app-nav.collapse button {
  white-space: nowrap;
  width: 4rem;
  text-align:center;
}
.app-nav.collapse a .text,
.app-nav.collapse button .text {
  height: 1px;
  width: 1px;
  padding-left: 3px;
  overflow: hidden;
  position:absolute;
}




.app-nav .icon {
  display: inline-block;
  height: 2rem;
  width: 2rem;
  vertical-align: middle;
  margin-right: 0.5rem;
  overflow:hidden;
}
.app-nav .icon svg {
  width:100%;
  height:100%;
  color:inherit;
  fill:var( --clr-app-color);
}


/*******************************/
/********* Active **********/
/*******************************/
.app-nav a[aria-current] {
  background: var(--clr-nav-curr-bg);
}
.app-container.light .app-nav a[aria-current] {
  color: var(--clr-app-color);
}
.app-container.light .app-nav a[aria-current] svg {
  color: var(--clr-app-color);
  fill: var(--clr-app-color);
}

/*******************************/
/********* lightmode **********/
/*******************************/
[curr-mode="light"] .app-nav a svg {
  fill:var(--clr-app-bg);
}


/*******************************/
/********* nav toggle **********/
/*******************************/
#navtoggle {
  position:absolute;
  left:calc(100% - 4px);
  bottom:.5rem;
  background:var(--clr-box-bg);
  margin:0;
  padding:0;
  width:auto;
  z-index:999999;
}
[curr-mode="light"] #navtoggle {
  background:none;
}
#navtoggle .icon {
  padding:2rem .5rem;
  margin:0;
  height:auto;
  width:auto;
  border-top-right-radius:.5rem;
  border-bottom-right-radius:.5rem;
}
#navtoggle .icon svg {
  height:1rem;
  width:1rem;
  transform:rotate(180deg);
}
.collapse #navtoggle .icon svg {
  transform:rotate(0deg);
}
#navtoggle .text {
  height:1px;
  width:1px;
  overflow:hidden;
  display:inline-block;
  position:absolute;
}
</style>
