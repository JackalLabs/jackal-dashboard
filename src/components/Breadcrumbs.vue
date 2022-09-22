<template>
  <div class="breadcrumbs">
    <div
      class="crumb"
      v-for="(stem, index) in location.split('/')"
      :key="index"
      @click="newLoc(index, location.split('/'))"
    >
      <span> {{stem}} </span>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

@Options({
  props: [
    'location' // string
    ],
  methods: {
    newLoc (index: number, location: string[]) {
      this.$emit('newLoc', { index, location })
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
  background: #0B152C;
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
