<template>
  <div class="shared">
    <p>Shared</p>
    <button @click="deleteAll">Delete All Messages</button>
    <p>hi</p>
    <div
      v-for="(message, index) in getAllMessages"
      :key="index"
    >
      <p
        tabindex="0"
        @click="previewFile(true, index)"
        @focusout="previewFile(false)"
        @keydown.esc="previewFile(false)"
      >
        {{message.contents}}
      </p>
    </div>
    <div v-if="previewImg || previewFileSrc" class="preview-container">
      <img v-if="previewImg" v-bind:src="previewImg">
      <iframe
        v-if="previewFileSrc"
        v-bind:src="previewFileSrc"
        frameborder="0"
        height="100%"
        width="80%"
      />
    </div>
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import { mapGetters, mapMutations } from 'vuex'
import { fetchFile } from '@/helpers/fetch'
import { getViewingKey } from '@/helpers/util'

@Options({
  props: {},
  data: () => ({
    previewImg: '',
    previewFileSrc: ''
  }),
  methods: {
    ...mapMutations([
      'updateLoadingStatus'
    ]),
    async previewFile (status, index) {
      this.updateLoadingStatus(true)

      if (!status) {
        this.previewImg = ''
        this.previewFileSrc = ''
      } else {
        const json = this.getAllMessages[index].contents
        const message = JSON.parse(json)
        const res = await this.getJackalContract.get_contents(getViewingKey(), message.path)
        const data = JSON.parse(res.file.contents)
        const file = await fetchFile(data, this.getNodeUrl)

        const fileType = message.type.split('/')[0]
        if (fileType === 'image') {
          const imgUrl = URL.createObjectURL(file?.data)
          this.previewImg = imgUrl
        } else {
          const newBlob = new Blob([file?.data], { type: message.type })
          const fileUrl = URL.createObjectURL(newBlob)
          this.previewFileSrc = fileUrl
        }
      }

      this.updateLoadingStatus(false)
    },
    async deleteAll () {
      const res = await this.getJackalContract.delete_all_messages()
      console.log(res)
    }
  },
  computed: {
    ...mapGetters([
      'getJackalContract',
      'getAllMessages',
      'getNodeUrl'
    ])
  }
})
export default class Shared extends Vue {}
</script>

<style scoped>

.preview-container{
  position: absolute;
  width: 100vw;
  height: 100vh;
  margin: auto;
  top: 0;
  left: 0;
  z-index: 1;
  background: #040D2185;
  display: flex;
  align-items: center;
  justify-content: center;
}
.preview-container img{
  max-width: 400px;
}
</style>
