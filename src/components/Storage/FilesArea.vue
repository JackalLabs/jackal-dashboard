<template>
  <ul v-if="files.length > 0" class="files">
    <li
      v-for="(fileMeta, index) in files"
      :key="index"
    >
      <SingleFile
        :activeStore="props.activeStore"
        :meta="fileMeta"
      />
    </li>
  </ul>
  <div v-else>
    <p class="info-text">Click "Browse Files" to start uploading</p>
    <ul>
      <li
        v-for="(fileMeta, index) in data.placeholderFiles.value"
        :key="index"
      >
        <SingleFile
          :activeStore="props.activeStore"
          :meta="fileMeta"
        />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, Ref, watch } from 'vue'
import type { IFileMeta } from 'jackal.js'
import SingleFile from '@/components/Storage/SingleFile.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'
import { prop } from 'vue-class-component'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  // files: Ref<IFileMeta[]>
  placeholderFiles: Ref<IFileMeta[]>
}

const data: IDataStore = {
  // files: ref([] as IFileMeta[]),
  placeholderFiles: ref([
    {
      name: 'Important Doc',
      lastModified: 0,
      size: 10000000,
      type: 'application/pdf'
    },
    {
      name: 'Jackal Whitepaper',
      lastModified: 0,
      size: 550000,
      type: 'application/pdf'
    },
    {
      name: 'Spicy Meme',
      lastModified: 0,
      size: 90000,
      type: 'image/jpeg'
    }
  ])
}

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}

const files = computed(() => Object.values(props.activeStore.currDir?.getChildFiles() || {}) || [])
// watch(props.activeStore.uploadQueue, () => data.files.value = props.activeStore.currDir?.getChildFiles() || [])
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
