<template>
  <div class="breadcrumbs">
    <div
      class="crumb"
      v-for="(stem, index) in location()"
      :key="index"
      @click="newLoc(index)"
    >
      <span> {{ stem }} </span>
    </div>
  </div>
</template>

<script lang="ts">
import { ecosystem, setCurrentFolder } from '@/pseudostore'
import { Options, Vue } from 'vue-class-component'

@Options({
  props: [],
  methods: {
    async newLoc (index: number) {
      const path = this.location().slice(0, index)
      await setCurrentFolder(path, this.location()[index])
    }
  },
  computed: {
    location () {
      return `${ecosystem.currDir.getWhereAmI()}/${ecosystem.currDir.getWhoAmI()}`.split('/')
    }
  }
})
export default class Breadcrumbs extends Vue {}
</script>

<style scoped lang="scss">
.breadcrumbs {
  width: calc(100% - 90px);
  display: flex;
  align-items: center;
  // background: #0B152C;
  border-radius: 14px;
  gap: 10px;
  padding-left: 20px;
}

.crumb > span {
  cursor: pointer;
  color: #757B87;
  font-weight: bold;
}

.crumb > span:hover {
  text-decoration: underline;
}

.crumb::after {
  content: ">";
  margin-left: 10px;
  color: #09848a;
  font-weight: bold;
  font-family: Poppins;
  text-decoration: none;

}

.crumb:last-child::after {
  content: "";
}

</style>
