<template>
  <div class="left-menu" :class="[!this.menuActive && 'no-left-menu']">
    <div class="contents">
      <div class="logo">
        <JackalLogo v-if="this.menuActive" />
        <JackalHead v-else />
      </div>
      <router-link
        v-for="(item, index) in items"
        :key="index"
        class="option"
        :to="item.path"
        :class="[{ 'left-menu-active': item.path === current }]"
      >
        <button class="nav-button">
          <div class="leftmenu-svg">
            <component :is="item['svg']" :key="index" />
          </div>
          <div v-if="this.menuActive" class="menu-label">{{ item.label }}</div>
        </button>
      </router-link>
      <button @click="toggleMenu" class="nav-button">
        <div class="leftmenu-svg collapse-btn">
          <CollapseIcon />
        </div>
        <div v-if="this.menuActive" class="menu-label">Collapse</div>
      </button>
      <StorageUsedBar v-if="this.menuActive"/>
      <span class="storage-percentage" v-if="!this.menuActive"> {{Math.floor(activeStore.usage.used / activeStore.usage.bytes * 100)}}% </span>
      <button @click="toggleLight" class="lightmode-icon nav-button">
        <LightModeIcon />
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import JackalLogo from '@/assets/svg/JackalLogo.vue'
import JackalHead from '@/assets/svg/JackalHead.vue'
import HomeIcon from '@/assets/svg/HomeIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import SharedIcon from '@/assets/svg/SharedIcon.vue'
import GovernanceIcon from '@/assets/svg/GovernanceIcon.vue'
import ContactIcon from '@/assets/svg/ContactIcon.vue'
import CollapseIcon from '@/assets/svg/CollapseIcon.vue'
import LightModeIcon from '@/assets/svg/LightModeIcon.vue'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import StorageUsedBar from '@/components/StorageUsedBar.vue'

@Options({
  props: {
    current: String
  },
  components: {
    JackalLogo,
    JackalHead,
    CollapseIcon,
    LightModeIcon,
    StorageUsedBar
  },
  data: () => ({
    activeStore: getStore() as IPseudovuex,
    menuActive: true,
    dark: true,
    items: [
      {
        label: 'Home',
        svg: HomeIcon,
        path: '/'
      },
      // {
      //   label: 'Tagged',
      //   svg: TaggedIcon,
      //   path: '/tagged'
      // },
      // {
      //   label: 'Shared',
      //   svg: SharedIcon,
      //   path: '/shared'
      // },
      // {
      //   label: 'Integrations',
      //   svg: IntegrationsIcon,
      //   path: '/integrations'
      // },
      // {
      //   label: 'Contact',
      //   svg: ContactIcon,
      //   path: '/contact'
      // },
      {
        label: 'Name Service',
        svg: TaggedIcon,
        path: '/rns'
      }
      // ,
      // {
      //   label: 'Governance',
      //   svg: GovernanceIcon,
      //   path: '/governance'
      // }
      // {
      //   label: 'Billing',
      //   svg: SharedIcon,
      //   path: '/billing'
      // }
    ]
  }),
  methods: {
    toggleMenu() {
      this.$emit('toggleMenu')
      this.menuActive = !this.menuActive
    },
    toggleLight() {
      if (document.documentElement.getAttribute('curr-mode') === 'light') {
        document.documentElement.setAttribute('curr-mode', 'dark')
      } else {
        document.documentElement.setAttribute('curr-mode', 'light')
      }
      console.log(
        'CURRENT MODE: ' + document.documentElement.getAttribute('curr-mode')
      )
    }
  },
  computed: {
  },
  mounted() {
    document.documentElement.setAttribute('curr-mode', 'dark')
    console.log(
      'CURRENT MODE: ' + document.documentElement.getAttribute('curr-mode')
    )
  }
})
export default class LeftMenu extends Vue {}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style lang="scss">
:root {
  --button-text-image-color: #c0c5ce;
  --lightmode-icon-hover-color: #33456c;
  --left-menu-background-color: #0b152c;
  --bg-fill-color: #3b4d6e;
  --main-circle-color: #ffffff;
  --main-circle-transform: null;
  --moon-accents-opacity: null;
  --moon-accents-transform: translate(21px, 19px);
  --stars-opacity: null;
  --stars-transform: translate(89px, 18px);
  --clouds-opacity: 0;
  --clouds-transform: translate(54px, 17px);
  --sun-opacity: 0;
  --moon-opacity: null;
}

[curr-mode='light'] {
  --button-text-image-color: #050d21;
  --lightmode-icon-hover-color: #b5c1dc;
  --left-menu-background-color: #ebedf6;
  --bg-fill-color: #44A1A4;
  --main-circle-color: #FEE253;
  --main-circle-transform: translateX(100px);
  --moon-accents-opacity: 0;
  --moon-accents-transform: translate(121px, 19px);
  --stars-opacity: 0;
  --stars-transform: translate(69px, 18px);
  --clouds-opacity: null;
  --clouds-transform: translate(24px, 17px);
  --sun-opacity: null;
  --moon-opacity: 0;
}

$ButtonRadius: 14px;

.left-menu {
  display: flex;
  justify-content: center;
  flex-direction: row;
  background: var(--left-menu-background-color);
  overflow-y: auto;
  transition: background-color 0.3s, width 1s;
  height: 100vh;
  width: 256px;
  // max-width: 256px;
  min-width: 256px;
}
.no-left-menu {
  width: 6vw;
  min-width: 80px;
  overflow: hidden;
}

.left-menu::-webkit-scrollbar {
  display: none;
}

.no-left-menu .option {
  width: 85%;
}

.no-left-menu .leftmenu-svg,
.no-left-menu a {
  margin: 0 auto;
}

.storage-percentage {
  width: 100%;
  text-align: center;
}

.contents {
  margin: 0 24px;
  display: flex;
  width: 100%;
  flex-direction: column;
  padding: 0px;
  gap: 24px;
}
.contents a {
  text-decoration: none;
}
.logo {
  margin: 20px auto;
}

.nav-button {
  height: 58px;
  width: 100%;
  color: var(--button-text-image-color);
  border: 0;
  background: none;
  box-shadow: none;
  border-radius: $ButtonRadius;
  border: 1px solid transparent;
  padding: 1rem;
  display: grid;
  grid-template-columns: 50px 1fr;
  align-items: center;
}
.option button:hover {
  border: 1px solid #078286;
  cursor: pointer;
}

.no-left-menu button {
  justify-content: center;
}

.collapse-btn {
  transition: ease-in-out 0.3s;
}
.no-left-menu .collapse-btn {
  transform: rotate(180deg);
}

.leftmenu-svg {
  width: 22px;
  display: flex;
  align-items: center;
}
.leftmenu-svg > * {
  width: 100%;
}

.menu-label {
  text-align: left;
}

.left-menu-active {
  background: #078286;
  color: #ffffff;
  border-radius: $ButtonRadius;
}

.left-menu-active > * > .menu-label {
  color: #ffffff;
}

.left-menu-active > .nav-button > .leftmenu-svg > svg > path {
  fill: #ffffff;
}

// change stroke color without giving stroke to other svg's
.left-menu-active > .nav-button > .leftmenu-svg > svg > path.contactIcon {
  stroke: #ffffff;
}

.logo > svg > path,
.leftmenu-svg > svg > path {
  fill: var(--button-text-image-color);
}

// thicken contactIcon.svg without creating a stroke for other svg's
.leftmenu-svg > svg > path.contactIcon {
  stroke: var(--button-text-image-color);
}

// lightmode button css var styling
.lightmode {
  padding: 0;
  margin: auto auto 1rem auto;
  height: auto;
  width: 101px;
}

.lightmode > svg #bg {
  fill: var(--bg-fill-color);
}

.lightmode > svg #main-circle {
  fill: var(--main-circle-color);
  transform: var(--main-circle-transform);
}

.lightmode > svg #moon-accents {
  opacity: var(--moon-accents-opacity);
  transform: var(--moon-accents-transform);
}

.lightmode > svg #stars {
  opacity: var(--stars-opacity);
  transform: var(--stars-transform);
}

.lightmode > svg #clouds {
  opacity: var(--clouds-opacity);
  transform: var(--clouds-transform);
}
// lightmode icon styling
.lightmode-icon {
  display: flex;
  padding: 0;
  align-items: center;
  height: 32px;
  width: 32px;
  position: absolute;
  left: 20px;
  bottom: 20px;
}

.lightmode-icon:hover {
  background-color: var(--lightmode-icon-hover-color);
}

.lightmode-icon > svg .sun {
  opacity: var(--sun-opacity);
}

.lightmode-icon > svg .moon {
  opacity: var(--moon-opacity);
}
</style>
