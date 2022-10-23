<template>
  <div class="folders" v-if="dirs.length > 0">
      <Folder
        v-for="(dirName, index) of getChildDirs()"
        :key="index"
        :name="dirName"
        @click="newLoc(dirName)"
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

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { getStore } from '@/pseudovuex'
import Folder from '@/components/Folder.vue'

@Options({
  data: () => ({
    activeStore: getStore() as IPseudovuex
  }),
  components: {
    Folder
  },
  props: [
    'dirs',
    'mode'
  ],
  methods: {
    // todo - reconcile with Folder version
    // async newLoc (dirName: string) {
    //   await setCurrentFolder(ecosystem.currDir.getWhereAmI(), dirName)
    // },
    async createNewFolder () {
      const folderName = prompt('Enter new folder name:')?.trim()
      if (folderName === 'bye_fren') {
        const text = confirm('You are about to delete EVERYTHING!\n\nCool with that?')
        if (text === true) {
          // todo - fix this?
          await this.getJackalContract.forget_me()
          console.log('bye bye')
          location.reload()
        }
      } else if (folderName && folderName.length !== 0) {
        this.activeStore.updateLoadingStatus(true)
        await this.activeStore.addAndOpenFolder(folderName)
        this.activeStore.updateLoadingStatus(false)
      } else {
        // do nothing
      }
    },
    getChildDirs () {
      return this.activeStore.currDir.dirChildren
    }
  },
  computed: {}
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
  font-size: 1.2rem;
  color: #757B87;
  margin: auto;
}

</style>
