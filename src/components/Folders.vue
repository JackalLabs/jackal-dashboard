<template>
  <div class="folders" v-if="dirs.length > 0">
      <Folder
        v-for="(d, index) of dirs"
        :key="index"
        :name="d.name"
        :path="d.path"
        @click="newLoc(d.path)"
      />
  </div>
  <div class="folders" v-if="dirs.length == 0">
      <Folder
        class="placeholder"
        key="0"
        name="Create a folder"
        path=""
        @click="createNewFolder"
      />
      <p class="info-text">You have no folders here</p>
  </div>

</template>

<script>
import { Options, Vue } from 'vue-class-component'
import Folder from '@/components/Folder'
import { mapGetters, mapMutations } from 'vuex'
import { buildDir, loadDirContents } from '@/helpers/util'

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
      'updateActiveDir',
      'updateLoadingStatus'
    ]),
    newLoc (path) {
      this.$emit('newLoc', path.replace(/\/+/g, '/'))
    },
    async createNewFolder () {
      // this fn is an exact copy from Home
      const folderName = prompt('Enter new folder name:').trim()
      if (folderName === 'bye_fren') {
        const text = confirm('You are about to delete EVERYTHING!\n\nCool with that?')
        if (text === true) {
          await this.getJackalContract.forget_me()
          console.log('bye bye')
          location.reload()
        }
      } else if (folderName === null || folderName.length === 0) {
        // do nothing
      } else if (folderName !== null || folderName.length > 0) {
        this.updateLoadingStatus(true)
        const newDirectory = `${this.getActiveDir}/${folderName}/`
        await buildDir(newDirectory)
        loadDirContents(this.getActiveDir)
        this.updateLoadingStatus(false)
      }
    }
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
  margin-left: 2rem;
  display: flex;
  flex-wrap: wrap;
  // justify-content: space-evenly;
  gap: 40px;
  width: fit-content;
}

.info-text{
  font-size: 1.5rem;
  color: #757B87;
  margin: auto;
}

</style>
