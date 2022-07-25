<template>
  <div class="shared">
    <p>Shared</p>
    <button @click="deleteAll">[test]deleteAll </button>
    <p>hi</p>
    <div class="files">
      <SharedFile
        v-for="(message, index) in getAllMessages"
        :key="index"
        :message="message"
      />
    </div>

    <!-- <div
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
    </div> -->
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import { mapGetters, mapMutations } from 'vuex'
import { fetchFile } from '@/helpers/fetch'
import { getViewingKey } from '@/helpers/util'
import SharedFile from '@/components/SharedFile.vue'

@Options({
  components: {
    SharedFile
  },
  props: {},
  data: () => ({
    previewImg: '',
    previewFileSrc: ''
  }),
  methods: {
    ...mapMutations([
      'updateLoadingStatus',
      'updateAllMessages'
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
  },
  mounted () {
    // query all messages (this fn should prolly be on its own in util :D )
    const queryAllMessages = async () => {
      this.updateLoadingStatus(true)
      try {
        const res = await this.getJackalContract?.get_messages(getViewingKey())
        const messages = res && res.messages.filter((e, i) => {
          return i !== 0 && e
        })
        await this.updateAllMessages(messages)
      } catch (error) {
        console.log(error)
      }
      this.updateLoadingStatus(false)
    }
    queryAllMessages()
  }
})
export default class Shared extends Vue {}
</script>

<style scoped>

.files {
  min-height: 50vh;
  height: fit-content;
}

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
