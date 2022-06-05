<template>
  <div class="folders">
      <Folder v-for="(d, index) of dirs" :key="index" :name="d.name" @click="newLoc(d.path)"/>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import Folder from '@/components/Folder'

@Options({
  components: {
    Folder
  },
  props: [
    'dirs',
    'mode'
  ],
  methods: {
    newLoc (path) {
      this.$emit('newLoc', path.replace(/\/+/g, '/'))
    }
  }
})
export default class Folders extends Vue {}
</script>

<style scoped lang="scss">
.folders{
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  gap: 60px;
}

</style>
