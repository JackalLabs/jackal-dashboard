<template>
  <div v-if="files.length > 0" class="files">
    <SingleFile v-for="(fileMeta, index) in files" :key="index" :meta="fileMeta" :location="merkled()"/>
  </div>
  <div v-else>
    <p class="info-text">Click "Browse Files" to start uploading</p>
    <div class="placeholder" >
      <SingleFile v-for="(fileMeta, index) in placeholderFiles" :key="index" :meta="fileMeta"/>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import SingleFile from '@/components/Storage/SingleFile.vue'
import TaggedIcon from '@/assets/svg/TaggedIcon.vue'
import { getStore } from '@/pseudovuex'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'

@Options({
  components: {
    SingleFile
  },
  props: [
    'files'
  ],
  data: () => ({
    activeStore: getStore() as IPseudovuex,
    svg: {
      menuIcon: TaggedIcon
    },
    placeholderFiles: [
      {
        name: 'Important Doc',
        lastModified: 0,
        size: '10000000',
        type: 'application/pdf'
      },
      {
        name: 'Jackal Whitepaper',
        lastModified: 0,
        size: '550000',
        type: 'application/pdf'
      },
      {
        name: 'Spicy Meme',
        lastModified: 0,
        size: '90000',
        type: 'image/jpeg'
      }
    ]
  }),
  methods: {
    merkled () {
      return this.activeStore.currDir.getFullMerkle()
    }
  }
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
