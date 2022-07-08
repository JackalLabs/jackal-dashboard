<template>
  <div class="folders">
      <Folder
        v-for="(d, index) of dirs"
        :key="index"
        :name="d.name"
        :path="d.path"
        @click="newLoc(d.path)"
      />
  </div>
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import Folder from '@/components/Folder'
import { mapGetters, mapMutations } from 'vuex'

@Options({
  components: {
    Folder
  },
  props: [
    'dirs',
    'mode'
  ],
  methods: {
    ...mapMutations([
      'updateActiveDir'
    ]),
    newLoc (path) {
      this.$emit('newLoc', path.replace(/\/+/g, '/'))
    }
  },
  computed: {
    ...mapGetters([
      'getAddress',
      'getActiveDir'
    ])
  }
})
export default class Folders extends Vue {}
</script>

<style scoped lang="scss">
.folders{
  margin-left: 2rem;
  display: flex;
  flex-wrap: wrap;
  // justify-content: space-evenly;
  gap: 40px;
  width: fit-content;
}

</style>
