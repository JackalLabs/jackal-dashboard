<template>
  <div>
    <template v-if="data.displayMode.value === 0">
      <table class="files-table">
        <thead>
          <tr>
            <th scop="col" aria-sort="ascending">
              <button
                type="button"
                @click="changeMode(1)"
              >
                Display Mode
                <div class="svg" aria-hidden="true">
                  <component :is="miscSvgList['sort']" />
                </div>
              </button>
            </th>
            <th scop="col">
              <button type="button">
                File Name
              </button>
            </th>
            <th scop="col">
              <button type="button">
                File Size
              </button>
            </th>
            <th scop="col">
              Options
            </th>
          </tr>
        </thead>
        <template v-if="files.length > 0">
          <tbody>
          <tr
            v-for="(fileMeta, index) in files"
            :key="index"
          >
            <SingleFileLineItem
              :activeStore="props.activeStore"
              :meta="fileMeta"
            />
          </tr>
          </tbody>
        </template>

        <template v-else>
          <tbody>
          <tr
            v-for="(fileMeta, index) in data.placeholderFiles.value"
            :key="index"
          >
            <SingleFileLineItem
              :activeStore="props.activeStore"
              :meta="fileMeta"
            />
          </tr>
          </tbody>
        </template>
      </table>
    </template>

    <template v-else>
      <button
        type="button"
        @click="changeMode(0)"
      >
        Display Mode
        <div class="svg" aria-hidden="true">
          <component :is="miscSvgList['sort']" />
        </div>
      </button>
      <ul class="tiles files">
        <template v-if="files.length > 0">
          <SingleFileTileItem
            v-for="(fileMeta, index) in files"
            :key="index"
            :activeStore="props.activeStore"
            :meta="fileMeta"
          />
        </template>

        <template v-else>
          <SingleFileTileItem
            v-for="(fileMeta, index) in data.placeholderFiles.value"
            :key="index"
            :activeStore="props.activeStore"
            :meta="fileMeta"
          />
        </template>
      </ul>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Ref } from 'vue'
import type { IFileMeta } from 'jackal.js'
import SingleFileLineItem from '@/components/Storage/SingleFileLineItem.vue'
import SingleFileTileItem from '@/components/Storage/SingleFileTileItem.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'
import { miscSvgList } from '@/helpers/globals'
const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  // files: Ref<IFileMeta[]>
  displayMode: Ref<number>
  placeholderFiles: Ref<IFileMeta[]>
}

const data: IDataStore = {
  // files: ref([] as IFileMeta[]),
  displayMode: ref(0),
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

function changeMode (modeKey: number) {
  data.displayMode.value = modeKey
}

</script>

<style lang="scss">
table {width:100%}
table.files-table thead tr {}
table.files-table tbody tr:first-child td {padding-top:.75rem;}
table.files-table th {border-bottom:1px solid #333; font-weight: bold; padding:.5rem; font-weight:bold; }


table.files-table th:nth-child(1),
table.files-table td:nth-child(1) {width:125px}
table.files-table th:nth-child(3),
table.files-table td:nth-child(3) {width:125px}
table.files-table th:nth-child(4),
table.files-table td:nth-child(4) {width:50px}
table.files-table th .svg {display:inline-block;}

.tiles.files li .tiles li {}

.tiles.files,
.tiles.files li,
.tiles.files li ul,
.tiles.files li ul li  {
  min-width:0;
}
ul.tiles.files li.box {
  flex: 1 0 32%;
  display: flex;
  min-width: 186px;
}

ul.tiles.files li .icon,
ul.tiles.files li .text {
  border: none;
}

ul.tiles.files li .icon svg {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
}

@media(max-width:1024px) {}

ul.tiles.files li .text {
  border-left: thin solid gray
}

ul.tiles.files ul.tiles {
  list-style-type: none;
  padding: 0;
  text-align: left;
  width: 100%;
}

ul.tiles.files ul.tiles li {
  text-align: left;
  width: 100%;
}


ul.tiles.files ul li.bold {
  text-transform: uppercase;
  font-weight: bold
}

ul.tiles.files ul li button {
  text-transform: uppercase;
  font-weight: bold;
  background: var(--clr-blue-cadet);
  padding: 1rem;
  width: 100%;
  color: var(--clr-blue-royal);
  border:2px solid var(--clr-blue-cadet);
  transition:.3s ease;
  font-weight:bold;
}
ul.tiles.files ul li button:hover {
  color: var(--clr-blue-cadet);
  background:  var(--clr-box-bg);
}
[curr-mode=light] ul.tiles.files ul li button:hover {
  color: var(--clr-blue-royal);
  border-color: var(--clr-blue-royal);
  background:  #00000000;
}
</style>
