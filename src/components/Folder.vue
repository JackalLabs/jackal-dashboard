<template>
  <div
    class="folder"
    tabindex="0"
    @contextmenu.prevent="toggleDropDown(true)"
    @focusout="toggleDropDown(false)"
  >
    <div
      class="svg"
      @click="selectFolder"
    >
      <component :is="svg['folder']" />
    </div>
    <div class="ftext folder-name">{{name}}</div>
    <div class="dropdown-container" v-if="dropDownActive" >
      <transition name="fade" appear>
        <Dropdown
          :items="dropDownItems"
          :folder="folder"
          v-on="{deleteFolder}"
          />
      </transition>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import Dropdown from '@/components/DropDown.vue'

import FolderIcon from '@/assets/svg/FolderIcon.vue'

import { mapMutations, mapGetters } from 'vuex'
import { FolderFileHandler } from 'jackal.js'
import { changeFolder } from '@/helpers/util'

@Options({
  components: {
    Dropdown
  },
  props: {
    name: String
  },
  data: () => ({
    dropDownActive: false,
    dropDownItems: [
      {
        name: 'Delete Folder',
        action: 'deleteFolder'
      }
    ],
    svg: {
      folder: FolderIcon
    },
    folder: true
  }),
  methods: {
    ...mapMutations([
      'loadFolder',
      'removeChildFolders',
      'updateLoadingStatus'
    ]),
    // todo - reconcile with Folders version
    async selectFolder () {
      await changeFolder(this.name)
    },
    toggleDropDown (status: boolean) {
      this.dropDownActive = status
    },
    async deleteFolder () {
      this.updateLoadingStatus(true)

      // todo - verify logic
      this.removeChildFolders([this.name])

      this.updateLoadingStatus(false)
    }
  },
  computed: {
    ...mapGetters([
      'getWhoAmI',
      'getWhereAmI',
      'getFileIo',
      'getSigningClient'
    ])
  }
})
export default class Folder extends Vue { }
</script>

<style scoped lang="scss">

    .folder {
        width: 140px;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .folder-icon{
      border-radius: 10px;
      padding: 20px;
      padding-right: 38px;
      background: rgba(33, 187, 186, 0.2);
    }
    .svg{
        display: flex;
        align-items: center;
        border-radius: 10px;
        height: 100px;
        cursor: pointer;

    }

    .folder > .svg > svg {
        margin-top: auto;
        margin-bottom: auto;
        height: 60%;
        width: 100%;
        aspect-ratio: 1/1;
    }

    .ftext {
        cursor: pointer;

    }

    .folder:hover .folder-icon{
      opacity: 0.8;
    }

    .folder-name {
        text-align: center;
        margin-top: 7px;
    }

    .folder-file-count  {
        color: #757B87;
    }

    // Dropdown
  .dropdown-container {
    position: relative;
    display: flex;
    align-items: center;
    left: 25px;
    top: -90px;
  }
  .dropdown-container:hover{
    cursor: pointer;
  }

  .fade-enter-active {
  transition: all 0.3s ease-out;
  }
  .fade-leave-active {
      transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
  }
  .fade-enter-from,
  .fade-leave-to {
    transform: translateY(-20px);
    opacity: 0;
  }

.placeholder .folder-icon {
  opacity: 0.2;
  border: 0.5px dashed;
  transition: all 0.1s ease-out;
}
.placeholder:hover .folder-icon {
  opacity: 0.8;
}

</style>
