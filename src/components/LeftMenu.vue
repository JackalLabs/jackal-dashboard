<template>
  <div class="left-menu" :class="[!this.menuActive && 'no-left-menu', { light: getLightMode }]">
    <div class="contents">
      <div class="logo" :class="{ light: getLightMode }">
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
          <div class="leftmenu-svg" :class="{ light: getLightMode }">
            <component :is="item['svg']" :key="index" />
          </div>
          <div v-if="this.menuActive" class="menu-label">{{ item.label }}</div>
        </button>
      </router-link>
      <button @click="toggleMenu" class="nav-button">
        <div class="leftmenu-svg collapse-btn" :class="{ light: getLightMode }">
          <CollapseIcon />
        </div>
        <div v-if="this.menuActive" class="menu-label">Collapse</div>
      </button>
      <button v-if="this.menuActive" @click="toggleLight" class="lightmode nav-button">
        <LightModeBtn :class="{ light: getLightMode }"/>
      </button>
      <button v-if="!this.menuActive" @click="toggleLight" class="lightmode-icon nav-button" :class="{ light: getLightMode }">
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
      if (this.getLightMode) {
        document.documentElement.setAttribute('curr-mode', 'light')
      } else {
        document.documentElement.setAttribute('curr-mode', 'dark')
      }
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
      if (this.getLightMode) {
        this.updateLightMode(false)
        console.log('LIGHT MODE: ' + this.getLightMode)
      } else {
        this.updateLightMode(true)
        console.log('LIGHT MODE: ' + this.getLightMode)
      }
    }
  },
  mounted () {
    console.log('LIGHT MODE: ' + this.getLightMode)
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
$ButtonRadius: 14px;

.left-menu {
  display: flex;
  justify-content: center;
  flex-direction: row;
  background: #0b152c;
  overflow-y: auto;
  transition: ease-in-out 0.3s;
  height: 100vh;
  width: 258px;
}
.no-left-menu {
  width: 6vw;
  min-width: 80px;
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
  color: var(--button-text-color);
  border: 0;
  background: none;
  box-shadow: none;
  border-radius: $ButtonRadius;
  border: 1px solid transparent;
  padding: 1rem;
  display: grid;
  grid-template-columns: 50px 1fr;
  align-items: center;
  // transition: ease-in-out 0.3s;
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
  transition: 0s;
}

// 2 - thicken contactIcon.svg without creating a stroke for other svg's
.left-menu-active > .nav-button > .leftmenu-svg > svg > path.contactIcon {
  stroke: #ffffff;
  transition: 0s;
}

.lightmode {
  padding: 0;
  margin: auto auto 1rem auto;
  height: auto;
  width: 101px;
}

.lightmode-icon {
  display: flex;
  padding: 0;
  margin: auto auto 1rem auto;
  align-items: center;
  height: 32px;
  width: 32px;
}

.lightmode-icon:hover {
  background-color: #33456c;
}

// css variables for button text
:root {
  --button-text-color: #c0c5ce;
}

[curr-mode='light'] {
  --button-text-color: #050D21;
}

// Left Menu lightmode styling (hardcoded)
.left-menu.light {
  background: #F6F7FB;
}

.lightmode-icon.light:hover {
  background-color: #b5c1dc;
}

.logo.light > svg > path,
.leftmenu-svg.light > svg > path {
  fill: #050D21;
  // transition: ease-in-out 0.3s;
}

.logo:not(.light) > svg > path,
.leftmenu-svg:not(.light) > svg > path {
  fill: #C0C5CE;
  // transition: ease-in-out 0.3s;
}

// thicken contactIcon.svg without creating a stroke for other svg's
.leftmenu-svg.light > svg > path.contactIcon {
  stroke: #050D21;
}

.leftmenu-svg:not(.light) > svg > path.contactIcon {
    stroke: #C0C5CE;
}
</style>
