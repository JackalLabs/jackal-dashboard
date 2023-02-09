<template>
  <nav class="app-nav" aria-label="Primary">
      <div class="box">
        <div class="logo">
          <JackalLogo v-if="data.menuActive" />
          <JackalHead v-else />
        </div>

        <ul :class="[!data.menuActive && 'no-left-menu']">
          <li>
            <router-link
              :to="'/'"
              :class="[{ 'left-menu-active': '/' === props.current }]"
            >
              <span class="icon">
                <HomeIcon/>
              </span>
              <span class="text">Home</span>
            </router-link>
          </li>
          <li
            v-for='(item, index) in navOptions'
            :key="index"
          >
            <router-link
              :key="index"
              :to="item.path"
            >
              <span class="icon" aria-hidden="true">
                <component :is="navSvgList[item.icon]" />
              </span>
              <span class="text">{{ item.label }}</span>
            </router-link>
          </li>
<!--          TODO - remove after airdrop-->
          <li>
            <router-link
              :to="'/airdrop'"
            >
              <span class="icon" aria-hidden="true">
                <img class="scrt-icon" src="@/assets/tokens/scrt_token_icon.png" alt=""/>
              </span>
              <span class="text">SCRT Airdrop</span>
            </router-link>
          </li>
<!--          TODO - END-->
          <li>
            <button @click="toggleLight" aria-label="Light Mode" aria-pressed="false" id="lighttoggle">
              <span class="icon">
                <LightModeIcon />
              </span>
            </button>
          </li>
          <li>
            <button @click="toggleMenu" aria-pressed="false" id="navtoggle">
              <span class="icon">
                <CollapseIcon />
              </span>
              <span class="text">Collapse</span>
            </button>
          </li>
        </ul>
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
import HomeIcon from "@/assets/svg/nav/HomeIcon.vue";
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex, current: string }>()


interface IData {
  menuActive: boolean;
}
const data: IData = {
  menuActive: true
}

function toggleMenu() {
  const ourToggle = document.getElementById("navtoggle") as HTMLElement;
  const ourToggleState = ourToggle.getAttribute("aria-pressed");
  const ourNav = document.getElementsByClassName("app-nav");
  if(ourToggleState == "false"){
    ourToggle.setAttribute('aria-pressed',"true");
    ourNav[0].classList.add('collapse');
  }else{
    ourToggle.setAttribute('aria-pressed',"false");
    ourNav[0].classList.remove('collapse');
  }
}

function toggleLight() {
  const ourToggle = document.getElementById("lighttoggle") as HTMLElement;
  if (document.documentElement.getAttribute("curr-mode") === "light") {
    document.documentElement.setAttribute("curr-mode", "dark");
    ourToggle.setAttribute('aria-pressed',"false");
    props.activeStore.setDarkMode(true)
  } else {
    document.documentElement.setAttribute("curr-mode", "light");
    ourToggle.setAttribute('aria-pressed',"true");
    props.activeStore.setDarkMode(false)
  }
}

onMounted(() => {
  document.documentElement.setAttribute("curr-mode", "dark");
});
</script>


<style lang="scss">
// TODO - remove after airdrop
.scrt-icon {
  height: 100%;
  width: 100%;
}
.app-nav .box {
  /** component specific customization **/
  position:fixed;
  top:0;
  left:0;
  height:100vh;
  width:256px;
  margin: 0;
  border-radius:0;
}

/*******************************/
/********* LOGO ****************/
/*******************************/
.logo {
  margin:1rem auto 0;
  width:170px;
}
.logo svg {
  fill:#fafafa;
  margin-right:.5rem;
  width:auto;
  height:auto;
  display:inline-block;
  margin:0;
}

/*******************************/
/* LISTS AND LINKS / BUTTONS ***/
/*******************************/
.app-nav ul {
  padding: 1rem 0 2rem 0;
  margin:0;
  height:100%;
  overflow-y: scroll;
}
.app-nav ul li:first-child {
  margin-top:1rem;
}
.app-nav a,
.app-nav button {
  display: block;
  width:calc(100% - 2rem);
  text-align:left;
  padding: 1rem .5rem;
  margin: 0.5rem 0 .5rem 1rem;
  border-radius: 0.5rem;
  //transition: 0;
  overflow: hidden;
  background:none;
  border:none;
  position:static;
}

.app-nav a:focus,
.app-nav button:focus {
  position:relative;
  z-index: 9999999;
  border:none;
  box-shadow:none;
  outline:none;
  text-decoration:underline;
  text-decoration-color:currentColor;
  text-decoration-thickness: 3px;
}
.app-nav a:hover,
.app-nav button:hover {
  text-decoration:underline;
  text-decoration-color:currentColor;
  text-decoration-thickness: 3px;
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
/********* Light Mode Toggle ***********/
/*******************************/
#lighttoggle {position:absolute;bottom:2rem;width:auto; transition: .3s;}
#lighttoggle .icon {margin:0;}
#lighttoggle svg path.moon {fill:none}
#lighttoggle svg path.sun {fill:currentColor}
#lighttoggle:hover,
#lighttoggle:focus {outline:2px solid currentColor}

[curr-mode="light"] #lighttoggle {}
[curr-mode="light"] #lighttoggle svg path.moon {fill:currentColor}
[curr-mode="light"] #lighttoggle svg path.sun {fill:none}



/*******************************/
/********* COLLAPSE ***********/
/*******************************/
.app-nav.collapse {
  width: 5rem;
  flex: 0 0 5rem;
}
.app-nav.collapse .box {
  width:5rem;
}
.app-nav.collapse .logo {
  width:3.5rem;
  overflow:hidden;
  padding-left:.5rem;
}
.app-nav.collapse a,
.app-nav.collapse button {
  white-space: nowrap;
  width: 3rem;
  text-align:center;
  margin:0 auto;
}
.app-nav.collapse .text {
  height: 1px;
  width: 1px;
  padding-left: 3px;
  overflow: hidden;
  position:absolute;
}

/*******************************/
/********* Active **********/
/*******************************/
.app-nav a[aria-current] {
  background: #acfffd;
  color:#333;
}
.app-nav a[aria-current] svg path {
  fill:currentColor;
}

[curr-mode="light"] .app-nav a[aria-current] {
  color: var(--clr-app-color);
}
[curr-mode="light"] .app-nav a[aria-current] svg path {
  fill: var(--clr-white);
}

/** LIGHT MODE **/
.app-nav svg path {
  fill:var(--clr-white);
}
[curr-mode="light"] .app-nav svg path {
  fill:var(--clr-black-fogra);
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
  transition: background-color .2s;
}


#navtoggle:hover,
#navtoggle:focus {
  background:#0000;
}

[curr-mode="light"] #navtoggle {
  background:#0000;
}
[curr-mode="light"] #navtoggle:hover,
[curr-mode="light"] #navtoggle:focus {
  background:var(--clr-white);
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
