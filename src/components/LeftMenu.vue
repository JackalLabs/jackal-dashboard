<template>
  <div class="left-menu">
    <div class="gutter"></div>
    <div class="contents">

      <div class="logo"></div>
      <router-link v-for="(item, index) in items" :key="index" class="option" :to="item.path" :class="{active: index == current}">
        <button >
          <div class="svg">
            <component :is="item.svg" :key="index"></component>
          </div>
          <span>{{ item.label }}</span>
        </button>
      </router-link>

    </div>
    <div class="gutter"></div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import TaggedSvg from '@/assets/svg/Tagged.vue'

@Options({
  props: {
    current: Number
  },
  data: () => ({
    items: [
      {
        label: 'Home',
        svg: TaggedSvg,
        path: '/'
      },
      {
        label: 'Tagged Items',
        svg: TaggedSvg,
        path: '/tagged'
      },
      {
        label: 'Shared',
        svg: TaggedSvg,
        path: '/shared'
      },
      {
        label: 'Integrations',
        svg: TaggedSvg,
        path: '/integrations'
      },
      {
        label: 'Contact',
        svg: TaggedSvg,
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
  flex-direction: row;
  background: #0B152C;
}
.gutter {
  width: 24px;
}
.contents {
  display: flex;
  width: 100%;
  flex-direction: column;
  align-items: flex-start;
  padding: 0px;
  gap: 24px;
}
.contents a {
  text-decoration: none;
}
.logo {
  margin-bottom: 40px;
}
.option button {
  height: 58px;
  width: 100%;
  color: #C0C5CE;
  border: 0;
  background: none;
  box-shadow: none;
  border-radius: $ButtonRadius;
  display: grid;
  grid-template-columns: 50px 1fr;
}
.option button:hover {
  background: #0C3A3A;
}
.svg {
  width: 22px;
}
.svg > * {
  width: 100%;
}

.active {
  background: #078286;
  color: #FFFFFF;
  border-radius: $ButtonRadius;
}
</style>
