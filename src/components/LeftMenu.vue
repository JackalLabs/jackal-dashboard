<template>
  <div class="left-menu" :class="[!this.menuActive && 'no-left-menu']">
    <div class="contents">
      <div class="logo" >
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
          <div class="leftmenu-svg" >
            <component :is="item['svg']" :key="index" />
          </div>
          <div v-if="this.menuActive" class="menu-label">{{ item.label }}</div>
        </button>
      </router-link>
      <button @click="toggleMenu" class="nav-button">
        <div class="leftmenu-svg collapse-btn" >
          <CollapseIcon />
        </div>
        <div v-if="this.menuActive" class="menu-label">Collapse</div>
      </button>
      <button v-if="this.menuActive" @click="toggleLight" class="lightmode nav-button">
        <LightModeBtn :class="{ light: getLightMode }"/>
      </button>
      <button v-else @click="toggleLight" class="lightmode-icon nav-button" :class="{ light: getLightMode }">
        <LightModeIcon :class="{ light: getLightMode }"/>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import { mapGetters, mapMutations } from 'vuex'
import JackalLogo from '@/assets/svg/JackalLogo.vue'
import JackalHead from '@/assets/svg/JackalHead.vue'
import HomeIcon from '@/assets/svg/HomeIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import SharedIcon from '@/assets/svg/SharedIcon.vue'
import IntegrationsIcon from '@/assets/svg/IntegrationsIcon.vue'
import ContactIcon from '@/assets/svg/ContactIcon.vue'
import CollapseIcon from '@/assets/svg/CollapseIcon.vue'
import LightModeBtn from '@/assets/svg/LightModeButton.vue'
import LightModeIcon from '@/assets/svg/LightModeIcon.vue'

@Options({
  props: {
    current: String
  },
  components: {
    JackalLogo,
    JackalHead,
    CollapseIcon,
    LightModeBtn,
    LightModeIcon
  },
  data: () => ({
    menuActive: true,
    dark: true,
    items: [
      {
        label: 'Home',
        svg: HomeIcon,
        path: '/'
      },
      {
        label: 'Tagged',
        svg: TaggedIcon,
        path: '/tagged'
      },
      {
        label: 'Shared',
        svg: SharedIcon,
        path: '/shared'
      },
      // {
      //   label: 'Integrations',
      //   svg: IntegrationsIcon,
      //   path: '/integrations'
      // },
      {
        label: 'Contact',
        svg: ContactIcon,
        path: '/contact'
      },
      {
        label: 'Governance',
        svg: IntegrationsIcon,
        path: '/governance'
      }
    ]
  }),
  watch: {
    getLightMode: function () {
      const attribute = (this.getLightMode) ? 'light' : 'dark'
      document.documentElement.setAttribute('curr-mode', attribute)
    }
  },
  methods: {
    ...mapMutations([
      'updateLightMode'
    ]),
    toggleMenu () {
      this.$emit('toggleMenu')
      this.menuActive = !this.menuActive
    },
    toggleLight () {
      this.$emit('toggleLight')
      this.updateLightMode(!this.getLightMode)
      console.log('LIGHT MODE: ' + this.getLightMode)
    },
    beforeMount () {
      document.documentElement.setAttribute('curr-mode', 'dark')
      console.log('LIGHT MODE: ' + this.getLightMode)
    }
  },
  computed: {
    ...mapGetters([
      'getLightMode'
    ])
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
  --bg-fill-color: #3B4D6E;
  --main-circle-color: #FFFFFF;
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
  --button-text-image-color: #050D21;
  --lightmode-icon-hover-color: #b5c1dc;
  --left-menu-background-color: #F6F7FB;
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
  transition: background-color 0.3s, width 0.3s;
  height: 100vh;
  width: 258px;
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
  margin: auto auto 1rem auto;
  align-items: center;
  height: 32px;
  width: 32px;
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
