<template>
  <div class="home">
    <Breadcrumbs :location="location"/>
    <h2>Available Folders</h2>
    <Folders :dirs="directories"/>
    <h2>Available Files</h2>
    <Files :files="files"/>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import Breadcrumbs from '@/components/Breadcrumbs'
import Folders from '@/components/Folders'
import Files from '@/components/Files'

@Options({
  components: {
    Breadcrumbs,
    Folders,
    Files
  },
  props: {},
  data: () => ({
    location: 'home/www/myLoc',
    directories: [
      'a',
      'b'
    ],
    files: [
      'f1',
      'f2'
    ]
  })
})
export default class Home extends Vue {}
</script>

<style scoped lang="scss">

</style>
