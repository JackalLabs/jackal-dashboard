<template>
<div id="coreview" class="bg">
  <Loading v-if="processing" />

  <div v-else class="wrapper">
    <div class="title">My Files</div>
    <div>
      <ul id="example-1">
        <li v-for="item in contents" :key="item.name" @click="fetch(item)" role="button">
          {{ item.name }}
        </li>
      </ul>
    </div>
  </div>
</div>
</template>

<script>
import { defineComponent } from 'vue'
import Loading from "@/components/Loading";

export default defineComponent({
  name: "CoreView",
  components: { Loading },
  props: {
		contents: [],
		fetch: Function,
		processing: Boolean,
	}
})
</script>

<style scoped>
li {
  cursor: pointer;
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
</style>
