<template>
  <div class="folders" v-if="dirs.length > 0">
      <Folder
        v-for="(dirName, index) of getDirs()"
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
        @click="createFolder"
      />
      <p class="info-text">You have no folders here</p>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { getStore } from '@/pseudovuex'
import Folder from '@/components/Storage/Folder.vue'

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
    async createFolder () {
      await this.activeStore.addAndOpenFolder()
    },
    getDirs () {
      if (!this.activeStore.currDir) throw new Error('No currDir')
      return this.activeStore.currDir.getChildDirs()
    },
    async newLoc (name: string) {
      await this.activeStore.setCurrentFolder(this.location, name)
    }
  },
  computed: {
    location () {
      return `${this.activeStore.currDir.getWhereAmI()}/${this.activeStore.currDir.getWhoAmI()}`
    }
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
  font-size: 1.2rem;
  color: #757B87;
  margin: auto;
}

</style>
