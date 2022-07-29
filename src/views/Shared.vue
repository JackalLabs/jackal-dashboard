<template>
  <div class="shared">
    <h2>Shared with me</h2>
    <div class="files">
      <SharedFile
        v-for="(message, index) in getAllMessages"
        :key="index"
        :message="message"
      />
    </div>

  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import { mapGetters, mapMutations } from 'vuex'
import { getViewingKey } from '@/helpers/util'
import SharedFile from '@/components/SharedFile.vue'

@Options({
  components: {
    SharedFile
  },
  props: {},
  data: () => ({
  }),
  methods: {
    ...mapMutations([
      'updateLoadingStatus',
      'updateAllMessages'
    ]),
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

        // Filter out the first placeholder message
        let messages = await res && res.messages.filter((e, i) => {
          return i !== 0 && e
        })

        // parse JSON contents
        messages = messages && messages.map(e => {
          return {
            contents: JSON.parse(e.contents),
            owner: e.owner
          }
        })

        // Filter files that got access revoked
        const filtered = filterMessages(messages)

        console.log('before: ', messages)
        console.log('final: ', filtered)

        await this.updateAllMessages(filtered)
      } catch (error) {
        console.log(error)
      }
      this.updateLoadingStatus(false)
    }

    const filterMessages = (sample) => {
      const math = {}
      const result = []
      sample && sample.map(
        e => {
          const { path, value } = e.contents
          math[path] = math[path] || 0
          math[path] = math[path] + value
        }
      )
      sample && sample.map(
        e => {
          const { path, value } = e.contents
          if (math[path] === 1) {
            result.push(e)
          }
        }
      )
      return result
    }

    queryAllMessages()
  }
})

export default class Shared extends Vue {}

</script>

<style scoped>
.shared {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 0 50px;
}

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
