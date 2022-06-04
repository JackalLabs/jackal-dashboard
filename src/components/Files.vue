<template>
  <div class="files">
    <div v-for="(file, index) in files" :key="index" @click="fetch(file.path)" class="filerow" :class="{listlimit: mode === 'list', tilelimit: mode === 'tile'}">
<!--      <div :class="{listlimit: mode === 'list', tilelimit: mode === 'tile'}">-->
<!--        <GrabFileIcon :ident="file.type" />-->
        <span>{{ file.name }}</span>
        <span>{{ file.type }}</span>
        <span>{{ file.size }}</span>
<!--        <button >-->
<!--          <div class="svg">-->
<!--            <component :is="menuIcon" :key="index" />-->
<!--          </div>-->
<!--          <div class="menu-label">{{ item.label }}</div>-->
<!--        </button>-->
<!--      </div>-->

    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import GrabFileIcon from '@/components/GrabFileIcon'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'

@Options({
  components: {
    GrabFileIcon
  },
  props: [
    'files',
    'mode',
    'fetch'
  ],
  data: () => ({
    svg: {
      menuIcon: TaggedIcon
    }
  })
})
export default class Files extends Vue {}
</script>

<style scoped lang="scss">
.listlimit {
  height: 50px;
  width: 50px;
}
.tilelimit {
  height: 50px;
  width: 50px;
}
.filerow {
  width: 100%;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  cursor: grab;
}
</style>
