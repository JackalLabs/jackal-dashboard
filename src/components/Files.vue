<template>
  <div class="files">
    <File v-for="(file, index) in files" :key="index" :name="file.name" :size="file.size" :ident="file.type" :contract="contract" :url="url" />
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import File from '@/components/File'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'

@Options({
  components: {
    File
  },
  props: [
    'files',
    'mode',
    'fetch',
    'contract',
    'url'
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
.filerow {
  width: 100%;
  display: flex;
  // justify-content: space-between;
  gap: 60px;
}

.files {
  overflow-y: auto;
  height: 100%;
}
.files::-webkit-scrollbar {
    display: none;
}

</style>
