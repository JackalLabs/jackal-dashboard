<template>
    <li
      v-for="(stem, index) in location"
      :key="index"
      @click="newLoc(index)"
    >
      <span> {{ stem }} </span>
    </li>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import { getStore } from '@/pseudovuex'

@Options({
  data: () => ({
    activeStore: getStore()
  }),
  props: [],
  methods: {
    async newLoc (index: number) {
      const path = this.activeStore.currDir.getWhereAmI().slice(0, index + 1).toString()
      await this.activeStore.setCurrentFolder(path, this.location[index])
    }
  },
  computed: {
    location () {
      const longPath = `${this.activeStore.currDir.getWhereAmI()}/${this.activeStore.currDir.getWhoAmI()}`
      // const usedPath = longPath.split('/').filter(el => el !== 's')
      return longPath.split('/').filter(el => el !== 's')
    }
  }
})
export default class Breadcrumbs extends Vue {}
</script>

<style scoped lang="scss">

</style>
