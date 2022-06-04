<template>
  <div class="folders">
      <Folder v-for="(d, index) of dirs" :key="index" :name="d.name" :ident="'txt'"/>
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
  ]
})
export default class Folders extends Vue {}
</script>

<style scoped lang="scss">
.folders{
  display: flex;
  // justify-content: space-between;
  gap: 60px;
}

</style>
