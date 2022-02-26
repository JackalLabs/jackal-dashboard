<template>
  <div id="leftbar">
    <div class="section-header">
      <div>
        <span>My Queue</span>
      </div>
      <div>
        <input id="fileUpload" multiple @change="echoSelections" type="file" ref="singleFile" hidden>
        <span @click="triggerPicker" role="button" class="btn">Select File</span>
        <span @click="push" role="button" class="btn">Upload Queue</span>
        <span @click="abort" role="button" class="btn">Cancel All</span>
      </div>
    </div>

    <ul id="array-rendering">
      <li v-for="(file, index) in files" :key="file.id" >
        <span>{{ file.name }}</span> <span>::</span> <span @click="remove(index)" role="button" class="status">Cancel</span>
      </li>
    </ul>
  </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'LeftBar',
  props: ['files', 'abort', 'push', 'remove'],
  data: () => ({
    singleFiles: []
  }),
  methods: {
    triggerPicker () {
      this.$refs.singleFile.click()
    },
    echoSelections (e) {
      this.$emit('singles', e.target.files)
      this.singleFiles.push(...e.target.files)
    }
  }
})
</script>

<style scoped>
#leftbar {
  height: 100%;
  width: 100%;
  background-color: black;
}

.section-header {
  display: flex;
  margin: 8px;
  justify-content: space-between;
}
.btn {
  cursor: pointer;
  padding: 5px;
  border: 2px solid;
  border-radius: 5px;
}
.status:hover {
  cursor: pointer;
  color: red;
}
</style>
