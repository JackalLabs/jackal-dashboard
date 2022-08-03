<template>
  <div v-if="files.length > 0" class="files">
    <File
      v-for="(file, index) in files"
      :key="index"
      :filePath="file.path"
      :name="file.name"
      :size="file.size"
      :ident="file.type"
      :url="url" />
  </div>
  <div v-if="files.length == 0">
    <p class="info-text">Click "Browse Files" to start uploading</p>
    <div class="placeholder" >
      <File
        v-for="(file, index) in placeholderFiles"
        :key="index"
        :name="file.name"
        :size="file.size"
        :ident="file.ident"
      />
    </div>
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
    'url'
  ],
  data: () => ({
    svg: {
      menuIcon: TaggedIcon
    },
    placeholderFiles: [
      {
        name: 'Important Doc',
        size: '10000000',
        ident: 'application/pdf'
      },
      {
        name: 'Jackal Whitepaper',
        size: '550000',
        ident: 'application/pdf'
      },
      {
        name: 'Spicy Meme',
        size: '90000',
        ident: 'image/jpeg'
      }

    ]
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
  // overflow-y: auto;
  min-height: 50vh;
  height: fit-content;
}
.files::-webkit-scrollbar {
    display: none;
}

.placeholder{
  pointer-events: none;
  filter: blur(2px);
  -webkit-mask-image: -webkit-gradient(linear, left top,
    left bottom, from(rgba(0,0,0,0)), to(rgba(0,0,0,1)));
}

.info-text{
  font-size: 1.2rem;
  color: #757B87;
  width: fit-content;
  margin: 1rem auto;
}

</style>
