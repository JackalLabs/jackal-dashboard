<template>
  <div class="left-menu" :class="!this.menuActive && 'no-left-menu'">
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
        :class="[{ active: item.path === current }, {test: getLightMode }]"
      >
        <button :class="{test: getLightMode }">
          <div class="svg">
            <component :is="item['svg']" :key="index" />
          </div>
          <div v-if="this.menuActive" class="menu-label">{{ item.label }}</div>
        </button>
      </router-link>
      <button @click="toggleMenu">
        <div class="svg collapse-btn">
          <CollapseIcon />
        </div>
        <div v-if="this.menuActive" class="menu-label" :class="{light: getLightMode}">Collapse</div>
      </button>
      <button v-if="this.menuActive" @click="toggleLight" class="lightmode">
        <LightModeBtn :class="{ light: getLightMode }"/>
      </button>
      <button v-if="!this.menuActive" @click="toggleLight" class="lightmode-icon">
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
      this.dark = !this.dark
      if (this.getLightMode) {
        this.updateLightMode(false)
        console.log('LIGHT MODE OFF')
      } else {
        this.updateLightMode(true)
        console.log('LIGHT MODE ON')
      }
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
<style scoped lang="scss">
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

.no-left-menu .svg,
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

button {
  height: 58px;
  width: 100%;
  color: #c0c5ce;
  border: 0;
  background: none;
  box-shadow: none;
  border-radius: $ButtonRadius;
  border: 1px solid #0b152c;
  padding: 1rem;
  display: grid;
  grid-template-columns: 50px 1fr;
  align-items: center;
  transition: ease-out 0.2s;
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

.svg {
  width: 22px;
  display: flex;
  align-items: center;
}
.svg > * {
  width: 100%;
}

.menu-label {
  text-align: left;
}

.active {
  background: #078286;
  color: #ffffff;
  border-radius: $ButtonRadius;
}

.active > * > .menu-label {
  color: #ffffff;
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
  filter: brightness(150%);
  background-color: #24304b;
}

.light {
  color: black;
}

.test {
  background: white;
  color: black;
  transition: 0.3s ease;
}
</style>
