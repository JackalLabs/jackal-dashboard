<template>
<div id="coreview" class="bg">
  <Loading v-if="processing" />

  <div v-else class="wrapper">
    <div class="subWrap">
      <div class="title">My Den</div>
      <div class="split"></div>
      <div class="location">
        <input type="text" @change="updateLoc" :value="location" name="location" id="loc">
        <span @click="addSubfolder" role="button" class="btn">Create New Subfolder</span>
        <template v-if="(location.match(/\//g) || []).length > 1">
          <span> | </span>
          <span @click="deleteList" role="button" class="btn">Delete Selected</span>
          <span> | </span>
          <span @click="upOne" role="button" class="btn">Up One</span>
        </template>
      </div>
    </div>
    <div>
      <template v-if="contents.dirs.length">
        <ul id="dirs">
          <li v-for="dir in contents.dirs" :key="dir.name" >
            <span @click="deleteDir(dir.longName)" role="button" class="btn">Delete</span>
            <span> | </span>
            <span @click="newLoc(dir.longName)" role="button" class="btn">Open</span>
            <span> | </span>
            <input type="checkbox" :id="dir.name" :value="dir.longName" v-model="checkedDirs">
            <span> | </span>
            {{ dir.name }}
          </li>
        </ul>
        <hr />
      </template>
      <ul id="files">
        <li v-for="item in contents.files" :key="item.name" >
          <span @click="deleteItem(item)" role="button" class="btn">Delete</span>
          <span> | </span>
          <span @click="fetch(item)" role="button" class="btn">Download</span>
          <span> | </span>
          <input type="checkbox" :id="item.name" :value="item.longName" v-model="checkedFiles">
          <span> | </span>
          {{ item.name }}
        </li>
      </ul>
    </div>
  </div>
</div>
</template>

<script>
import { defineComponent } from 'vue'
import Loading from '@/components_off/Loading'

import Swal from 'sweetalert2'

export default defineComponent({
  name: 'CoreView',
  components: { Loading },
  props: {
    contents: Object,
    fetch: Function,
    deleteItem: Function,
    deleteDir: Function,
    deleteList: Function,
    processing: Boolean,
    location: String
  },
  data: () => ({
    checkedDirs: [],
    checkedFiles: []
  }),
  methods: {
    updateLoc (e) {
      this.$emit('newLoc', e.target.value)
    },
    newLoc (longName) {
      this.$emit('newLoc', longName.replace(/\/+/g, '/'))
    },
    async addSubfolder () {
      const { value: rawSubFolder } = await Swal.fire({
        title: 'Enter New Subfolder Name',
        input: 'text',
        inputLabel: 'Folder Name',
        inputValue: '',
        showCancelButton: true,
        inputValidator: (value) => {
          if (!value) {
            return 'You need to set a name!'
          }
        }
      })

      if (rawSubFolder) {
        const subFolder = `${this.location}/${rawSubFolder}`.replace(/\/+/g, '/')
        this.newLoc(subFolder)
      }
    },
    upOne () {
      const parent = this.location.split('/')
      parent.pop()
      this.newLoc(`/${parent.join('/')}`)
    }
  },
  watch: {
    checkedDirs (value) {
      this.$emit('checkedDirs', value)
    },
    checkedFiles (value) {
      this.$emit('checkedFiles', value)
    }
  }
})
</script>

<style scoped>
/*li {*/
/*  cursor: pointer;*/
/*}*/

.subWrap {
  display: flex;
  flex-direction: row;
}
.split {
  padding-left: 15px;
  padding-right: 15px;
}
.location {
  width: 100%;
}
.bg {
  width: 100%;
  height: 100%;
  background-image: url('../assets/images/JACKAL_CREAM_TRIMMED.png');
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center center;
  background-color: black;
}
.wrapper {
  height: 100%;
  width: 100%;
  background-color: black;
  opacity: 0.94;
}

.btn {
  cursor: pointer;
  padding: 2px;
}
.btn:hover {
  color: gray;
}
</style>
