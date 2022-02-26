<template>
<div id="coreview" class="bg">
  <Loading v-if="processing" />

  <div v-else class="wrapper">
    <div class="subWrap">
      <div class="title">My Files</div>
      <div class="split"></div>
      <div class="location"><input disabled type="text" @change="updateLoc" :value="location" name="location" id="loc"></div>
    </div>
    <div>
      <ul id="example-1">
        <li v-for="item in contents" :key="item.name" >
          <span @click="deleteItem(item)" role="button" class="btn">Delete</span>
          <span> | </span>
          <span @click="fetch(item)" role="button" class="btn">Download</span>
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
import Loading from '@/components/Loading'

export default defineComponent({
  name: 'CoreView',
  components: { Loading },
  props: {
    contents: Array,
    fetch: Function,
    deleteItem: Function,
    processing: Boolean,
    location: String
  },
  methods: {
    updateLoc (e) {
      this.$emit('newLoc', e.target.value)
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
