<template>
  <div class="left-menu" :class="[!data.menuActive && 'no-left-menu']">
    <div class="contents">
      <div class="logo">
        <JackalLogo v-if="data.menuActive" />
        <JackalHead v-else />
      </div>
      <nav aria-label="Primary">
        <ul>
          <li>
            <router-link
              class="option"
              :to="'/'"
              :class="[{ 'left-menu-active': '/' === current }]"
            >
              <span class="leftmenu-svg">
                <component :is="navSvgList['home']" />
              </span>
              <span v-if="data.menuActive" class="menu-label">Home</span>
            </router-link>
          </li>
          <li>
            <router-link
              v-for="(item, index) in navOptions"
              :key="index"
              class="option"
              :to="item.path"
              :class="[{ 'left-menu-active': item.path === current }]"
            >
              <span class="leftmenu-svg">
                <component :is="navSvgList[item.icon]" />
              </span>
              <span v-if="data.menuActive" class="menu-label">
                {{ item.label }}
              </span>
            </router-link>
          </li>
          <li>
            <button @click="toggleMenu" class="nav-button" aria-expanded="true">
              <!-- aria expanded must indicate state where "true" means the text is visible-->
              <span class="leftmenu-svg collapse-btn">
                <CollapseIcon />
              </span>
              <span v-if="data.menuActive" class="menu-label">Collapse</span>
            </button>
          </li>
          <li>
            <button @click="toggleLight" class="lightmode-icon nav-button" aria-label="Light Mode" aria-pressed="false">
              <!-- aria-pressed must indicate state where "true" means light mode is active-->
              <LightModeIcon />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { navOptions } from "@/helpers/listOptions";
import { navSvgList } from "@/helpers/globals";

import JackalLogo from "@/assets/svg/JackalLogo.vue";
import JackalHead from "@/assets/svg/JackalHead.vue";
import CollapseIcon from "@/assets/svg/CollapseIcon.vue";
import LightModeIcon from "@/assets/svg/LightModeIcon.vue";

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

const emit = defineEmits(["toggleMenu"]);

function toggleMenu() {
  emit("toggleMenu");
  data.menuActive = !data.menuActive;
}
function toggleLight() {
  if (document.documentElement.getAttribute("curr-mode") === "light") {
    document.documentElement.setAttribute("curr-mode", "dark");
  } else {
    document.documentElement.setAttribute("curr-mode", "light");
  }
  console.log(
    "CURRENT MODE: " + document.documentElement.getAttribute("curr-mode")
  );
}

onMounted(() => {
  document.documentElement.setAttribute("curr-mode", "dark");
  console.log(
    "CURRENT MODE: " + document.documentElement.getAttribute("curr-mode")
  );
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss">
.logo {
  text-align: center;
  padding: 2.5rem 1rem 0;
}
[curr-mode="light"] .logo {
  svg,
  svg path {
    fill: rgba(004,013,033,.8);
  }
}

nav[aria-label="Primary"] {
  background: inherit;
  color: inherit;
  padding: 2.5rem 1rem 1rem;
  * {
    background: inherit;
    color: inherit;
    border: none;
    vertical-align: middle;
  }

  a,
  button {
    display: block;
    width: 100%;
    line-height: 1.25;
    padding: 1rem;
    border-radius: 0.8rem;
    text-align: left;
    font-weight: bold;
    span {
      display: inline-block;
      margin-right: 1rem;
      max-height: 2rem;
      svg {
        width: 1.5rem;
        max-width: 1.5rem;
      }
    }
    &[aria-current] {
      background: var(--clr-blue-tiffany);
      color: var(--clr-white);
    }
  }
}
[curr-mode="light"] nav[aria-label="Primary"] {
  a,
  button {
    color:rgba(004,013,033,.8);
    span {
      svg,
      svg path {
        fill:rgba(004,013,033,.7);
      }
    }
    &[aria-current] {
      background:rgba(008,180,178,.5);
      color:rgba(004,013,033,.8);
      * {
        background:none;
        svg,
        svg path {
          fill:rgba(004,013,033,.8);
        }
      }
    }
  }
}

// :root {
//   --button-text-image-color: #c0c5ce;
//   --lightmode-icon-hover-color: #33456c;
//   --left-menu-background-color: #0b152c;
//   --bg-fill-color: #3b4d6e;
//   --main-circle-color: #ffffff;
//   --main-circle-transform: null;
//   --moon-accents-opacity: null;
//   --moon-accents-transform: translate(21px, 19px);
//   --stars-opacity: null;
//   --stars-transform: translate(89px, 18px);
//   --clouds-opacity: 0;
//   --clouds-transform: translate(54px, 17px);
//   --sun-opacity: 0;
//   --moon-opacity: null;
// }

// [curr-mode="light"] {
//   --button-text-image-color: #050d21;
//   --lightmode-icon-hover-color: #b5c1dc;
//   --left-menu-background-color: #ebedf6;
//   --bg-fill-color: #44a1a4;
//   --main-circle-color: #fee253;
//   --main-circle-transform: translateX(100px);
//   --moon-accents-opacity: 0;
//   --moon-accents-transform: translate(121px, 19px);
//   --stars-opacity: 0;
//   --stars-transform: translate(69px, 18px);
//   --clouds-opacity: null;
//   --clouds-transform: translate(24px, 17px);
//   --sun-opacity: null;
//   --moon-opacity: 0;
// }

// $ButtonRadius: 14px;

// .left-menu {
//   display: flex;
//   justify-content: center;
//   flex-direction: row;
//   background: var(--left-menu-background-color);
//   overflow-y: auto;
//   transition: background-color 0.3s, width 1s;
//   height: 100vh;
//   width: 256px;
//   // max-width: 256px;
//   min-width: 256px;
// }
// .no-left-menu {
//   width: 6vw;
//   min-width: 80px;
//   overflow: hidden;
// }

// .left-menu::-webkit-scrollbar {
//   display: none;
// }

// .no-left-menu .option {
//   width: 85%;
// }

// .no-left-menu .leftmenu-svg,
// .no-left-menu a {
//   margin: 0 auto;
// }

// .storage-percentage {
//   width: 100%;
//   text-align: center;
// }

// .contents {
//   margin: 0 24px;
//   display: flex;
//   width: 100%;
//   flex-direction: column;
//   padding: 0px;
//   gap: 24px;
// }
// .contents a {
//   text-decoration: none;
// }
// .logo {
//   margin: 20px auto;
// }

// .nav-button {
//   height: 58px;
//   width: 100%;
//   color: var(--button-text-image-color);
//   border: 0;
//   background: none;
//   box-shadow: none;
//   border-radius: $ButtonRadius;
//   border: 1px solid transparent;
//   padding: 1rem;
//   display: grid;
//   grid-template-columns: 50px 1fr;
//   align-items: center;
// }
// .option button:hover {
//   border: 1px solid #078286;
//   cursor: pointer;
// }

// .no-left-menu button {
//   justify-content: center;
// }

// .collapse-btn {
//   transition: ease-in-out 0.3s;
// }
// .no-left-menu .collapse-btn {
//   transform: rotate(180deg);
// }

// .leftmenu-svg {
//   width: 22px;
//   display: flex;
//   align-items: center;
// }
// .leftmenu-svg > * {
//   width: 100%;
// }

// .menu-label {
//   text-align: left;
// }

// .left-menu-active {
//   background: #078286;
//   color: #ffffff;
//   border-radius: $ButtonRadius;
// }

// .left-menu-active > * > .menu-label {
//   color: #ffffff;
// }

// .left-menu-active > .nav-button > .leftmenu-svg > svg > path {
//   fill: #ffffff;
// }

// // change stroke color without giving stroke to other svg's
// .left-menu-active > .nav-button > .leftmenu-svg > svg > path.contactIcon {
//   stroke: #ffffff;
// }

// .logo > svg > path,
// .leftmenu-svg > svg > path {
//   fill: var(--button-text-image-color);
// }

// // thicken contactIcon.svg without creating a stroke for other svg's
// .leftmenu-svg > svg > path.contactIcon {
//   stroke: var(--button-text-image-color);
// }

// // lightmode button css var styling
// .lightmode {
//   padding: 0;
//   margin: auto auto 1rem auto;
//   height: auto;
//   width: 101px;
// }

// .lightmode > svg #bg {
//   fill: var(--bg-fill-color);
// }

// .lightmode > svg #main-circle {
//   fill: var(--main-circle-color);
//   transform: var(--main-circle-transform);
// }

// .lightmode > svg #moon-accents {
//   opacity: var(--moon-accents-opacity);
//   transform: var(--moon-accents-transform);
// }

// .lightmode > svg #stars {
//   opacity: var(--stars-opacity);
//   transform: var(--stars-transform);
// }

// .lightmode > svg #clouds {
//   opacity: var(--clouds-opacity);
//   transform: var(--clouds-transform);
// }
// // lightmode icon styling
// .lightmode-icon {
//   display: flex;
//   padding: 0;
//   align-items: center;
//   height: 32px;
//   width: 32px;
//   position: absolute;
//   left: 20px;
//   bottom: 20px;
// }

// .lightmode-icon:hover {
//   background-color: var(--lightmode-icon-hover-color);
// }

// .lightmode-icon > svg .sun {
//   opacity: var(--sun-opacity);
// }

// .lightmode-icon > svg .moon {
//   opacity: var(--moon-opacity);
// }
</style>
