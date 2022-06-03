<template>
  <div>
    <Breadcrumbs />
    <h2>Available Folders</h2>
    <Folders />
    <h2>Available Files</h2>
    <Files />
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
  props: {}
})
export default class Home extends Vue {}
</script>

<style scoped lang="scss">

</style>
