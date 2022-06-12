<template>
  <div class="left-menu">
    <!-- <div class="gutter"></div> -->
    <div class="contents">
      <div class="logo">
        <JackalLogo />
      </div>
      <router-link v-for="(item, index) in items" :key="index" class="option" :to="item.path" :class="{active: item.path === current}">
        <button >
          <div class="svg">
            <component :is="item['svg']" :key="index" />
          </div>
          <div class="menu-label">{{ item.label }}</div>
        </button>
      </router-link>

    </div>
    <div class="gutter"></div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import JackalLogo from '@/assets/svg/JackalLogo.vue'
import HomeIcon from '@/assets/svg/HomeIcon.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import SharedIcon from '@/assets/svg/SharedIcon.vue'
import IntegrationsIcon from '@/assets/svg/IntegrationsIcon.vue'
import ContactIcon from '@/assets/svg/ContactIcon.vue'

@Options({
  props: {
    current: String
  },
  components: {
    JackalLogo
  },
  data: () => ({
    items: [
      {
        label: 'Home',
        svg: HomeIcon,
        path: '/'
      },
      {
        label: 'Tagged Items',
        svg: TaggedIcon,
        path: '/tagged'
      },
      {
        label: 'Shared',
        svg: SharedIcon,
        path: '/shared'
      },
      {
        label: 'Integrations',
        svg: IntegrationsIcon,
        path: '/integrations'
      },
      {
        label: 'Contact',
        svg: ContactIcon,
        path: '/contact'
      }
    ]
  })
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
  background: #0B152C;
  overflow-y: auto;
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
.option button {
  height: 58px;
  width: 100%;
  color: #C0C5CE;
  border: 0;
  background: none;
  box-shadow: none;
  border-radius: $ButtonRadius;
  border: 1px solid #0B152C;
  padding: 1rem;
  display: grid;
  grid-template-columns: 50px 1fr;
  align-items: center;
  transition: ease-out 0.3s;
}
.option button:hover {
  // background: #0C3A3A;
  border: 1px solid #078286;
  cursor: pointer;
}
.svg {
  width: 22px;
  display: flex;
  align-items: center;
}
.svg > * {
  width: 100%;
}

.menu-label{
  text-align: left;
}

.active {
  background: #078286;
  color: #FFFFFF;
  border-radius: $ButtonRadius;
}

.active > * > .menu-label {
  color: #FFFFFF;

}
</style>
