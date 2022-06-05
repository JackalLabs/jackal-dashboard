<template>
  <div class="folders">
      <Folder v-for="(d, index) of dirs" :key="index" :name="d.name" @click="newLoc(d.path)"/>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import Folder from '@/components/Folder'
import { mapGetters, mapMutations } from 'vuex'

@Options({
  components: {
    Folder
  },
  props: [
    'dirs',
    'mode'
  ],
  methods: {
    ...mapMutations([
      'updateActiveDir'
    ]),
    newLoc (path) {
      this.$emit('newLoc', path.replace(/\/+/g, '/'))
    }
    // async updateDir (location) {
    //   this.updateActiveDir(location.replace(/\/+$/, ''))
    //   let skip = false
    //
    //   await this.contract.get_contents(this.viewingKey(), `${this.getAddress}${this.getActiveDir}/`)
    //     .then(async (resp) => {
    //       skip = true
    //       const parsed = JSON.parse(resp.file.contents)
    //       if (parsed.dir) {
    //         this.dirContents = await this.loadDirContents(this.dDir)
    //       } else {
    //         this.mkDownload({ name: this.dDir.split('/').slice(-1)[0], longName: `${this.addressBase}${this.dDir}/` })
    //       }
    //     })
    //     .catch(err => this.handleError(err, 'Invalid Path'))
    //   if (skip) {
    //     return
    //   }
    //   await this.buildDir(`${this.dDir}/`)
    //     .catch(err => this.handleError(err, 'Build Dir Failed'))
    //   this.dirContents = await this.loadDirContents(this.dDir)
    // },
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getActiveDir'
    ])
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
