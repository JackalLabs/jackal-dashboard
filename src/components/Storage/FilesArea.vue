<template>
  <div>
  <table v-if="files.length > 0" class="files-table">
    <thead>
        <tr>
          <th scop="col" aria-sort="ascending">
            <button type="button">
              File Type
              <div class="svg" aria-hidden="true">
                  <component :is="miscSvgList['sort']" />
                </div>
            </button>
          
          </th>
          <th scop="col"><button type="button">File Name</button></th>
          <th scop="col"><button type="button">File Size</button></th>
          <th scop="col">Options</th>
        </tr>
      </thead>
      <tbody>
    <tr
      v-for="(fileMeta, index) in files"
      :key="index"
    >
      <SingleFile
        :activeStore="props.activeStore"
        :meta="fileMeta"
      />
  </tr></tbody>
</table>
  <div v-else>
    <h2>Files as Table</h2>
    <table class="files-table">
      <thead>
        <tr>
          <th scop="col" aria-sort="ascending">
            <button type="button">
              File Type
              <div class="svg" aria-hidden="true">
                  <component :is="miscSvgList['sort']" />
                </div>
            </button>
          
          </th>
          <th scop="col"><button type="button">File Name</button></th>
          <th scop="col"><button type="button">File Size</button></th>
          <th scop="col">Options</th>
        </tr>
      </thead>
      <tbody>
      <tr
        v-for="(fileMeta, index) in data.placeholderFiles.value"
        :key="index"
      >
        <SingleFile
          :activeStore="props.activeStore"
          :meta="fileMeta"
        />
  </tr></tbody></table>


    
  </div>
  <!-- <h2>Files as tiles (mockup) - proposed</h2>
  <ul class="tiles files">
    <li class="box">
      <span class="icon"><svg fill="none" height="100%" viewBox="0 0 340 340" width="100%" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M87.1242 0H200.797L297.139 100.42V295.737C297.139 320.205 277.344 340 252.961 340H87.1242C62.6565 340 42.8615 320.205 42.8615 295.737V44.2627C42.861 19.795 62.6561 0 87.1242 0V0Z" fill="#F05858" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M200.712 0V99.6552H297.139L200.712 0Z" fill="white" fill-rule="evenodd" opacity="0.302"></path><path d="M92.0515 253.683V191.579H118.473C125.015 191.579 130.198 193.363 134.106 197.016C138.014 200.585 139.968 205.427 139.968 211.459C139.968 217.491 138.014 222.334 134.106 225.902C130.198 229.555 125.015 231.339 118.473 231.339H107.939V253.683H92.0515ZM107.939 217.831H116.689C119.068 217.831 120.937 217.321 122.212 216.132C123.486 215.028 124.166 213.498 124.166 211.46C124.166 209.421 123.486 207.891 122.212 206.787C120.938 205.597 119.068 205.088 116.689 205.088H107.939V217.831ZM146.509 253.683V191.579H168.513C172.846 191.579 176.924 192.174 180.747 193.448C184.57 194.722 188.054 196.507 191.112 198.971C194.17 201.349 196.634 204.578 198.418 208.656C200.117 212.734 201.052 217.406 201.052 222.674C201.052 227.856 200.118 232.529 198.418 236.606C196.634 240.685 194.17 243.913 191.112 246.292C188.053 248.755 184.57 250.539 180.747 251.814C176.924 253.088 172.846 253.683 168.513 253.683H146.509ZM162.056 240.175H166.644C169.108 240.175 171.402 239.92 173.526 239.325C175.564 238.731 177.519 237.796 179.388 236.522C181.172 235.248 182.616 233.463 183.636 231.085C184.655 228.706 185.165 225.902 185.165 222.674C185.165 219.36 184.655 216.557 183.636 214.178C182.616 211.799 181.172 210.015 179.388 208.741C177.519 207.467 175.565 206.532 173.526 205.937C171.402 205.343 169.108 205.088 166.644 205.088H162.056V240.175ZM209.038 253.683V191.579H253.216V205.088H224.925V215.027H247.524V228.451H224.925V253.683H209.038Z" fill="white"></path></svg></span>
      <span class="text">
        <ul class="tiles">
          
          <li class="bold">Important Doc</li>
          <li>Size: 9.54 MB</li>
          <li><button type="button">Preview</button></li>
        </ul>
      </span>	
    </li>  <li class="box">
      <span class="icon"><svg fill="none" height="100%" viewBox="0 0 340 340" width="100%" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M87.1242 0H200.797L297.139 100.42V295.737C297.139 320.205 277.344 340 252.961 340H87.1242C62.6565 340 42.8615 320.205 42.8615 295.737V44.2627C42.861 19.795 62.6561 0 87.1242 0V0Z" fill="#F05858" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M200.712 0V99.6552H297.139L200.712 0Z" fill="white" fill-rule="evenodd" opacity="0.302"></path><path d="M92.0515 253.683V191.579H118.473C125.015 191.579 130.198 193.363 134.106 197.016C138.014 200.585 139.968 205.427 139.968 211.459C139.968 217.491 138.014 222.334 134.106 225.902C130.198 229.555 125.015 231.339 118.473 231.339H107.939V253.683H92.0515ZM107.939 217.831H116.689C119.068 217.831 120.937 217.321 122.212 216.132C123.486 215.028 124.166 213.498 124.166 211.46C124.166 209.421 123.486 207.891 122.212 206.787C120.938 205.597 119.068 205.088 116.689 205.088H107.939V217.831ZM146.509 253.683V191.579H168.513C172.846 191.579 176.924 192.174 180.747 193.448C184.57 194.722 188.054 196.507 191.112 198.971C194.17 201.349 196.634 204.578 198.418 208.656C200.117 212.734 201.052 217.406 201.052 222.674C201.052 227.856 200.118 232.529 198.418 236.606C196.634 240.685 194.17 243.913 191.112 246.292C188.053 248.755 184.57 250.539 180.747 251.814C176.924 253.088 172.846 253.683 168.513 253.683H146.509ZM162.056 240.175H166.644C169.108 240.175 171.402 239.92 173.526 239.325C175.564 238.731 177.519 237.796 179.388 236.522C181.172 235.248 182.616 233.463 183.636 231.085C184.655 228.706 185.165 225.902 185.165 222.674C185.165 219.36 184.655 216.557 183.636 214.178C182.616 211.799 181.172 210.015 179.388 208.741C177.519 207.467 175.565 206.532 173.526 205.937C171.402 205.343 169.108 205.088 166.644 205.088H162.056V240.175ZM209.038 253.683V191.579H253.216V205.088H224.925V215.027H247.524V228.451H224.925V253.683H209.038Z" fill="white"></path></svg></span>
      <span class="text">
        <ul class="tiles">
          <li class="bold">Important Doc</li>
          <li>Size: 9.54 MB</li>
          <li><button type="button">Preview</button></li>
        </ul>
      </span>	
    </li>  <li class="box">
      <span class="icon"><svg fill="none" height="100%" viewBox="0 0 340 340" width="100%" xmlns="http://www.w3.org/2000/svg"><path clip-rule="evenodd" d="M87.1242 0H200.797L297.139 100.42V295.737C297.139 320.205 277.344 340 252.961 340H87.1242C62.6565 340 42.8615 320.205 42.8615 295.737V44.2627C42.861 19.795 62.6561 0 87.1242 0V0Z" fill="#F05858" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M200.712 0V99.6552H297.139L200.712 0Z" fill="white" fill-rule="evenodd" opacity="0.302"></path><path d="M92.0515 253.683V191.579H118.473C125.015 191.579 130.198 193.363 134.106 197.016C138.014 200.585 139.968 205.427 139.968 211.459C139.968 217.491 138.014 222.334 134.106 225.902C130.198 229.555 125.015 231.339 118.473 231.339H107.939V253.683H92.0515ZM107.939 217.831H116.689C119.068 217.831 120.937 217.321 122.212 216.132C123.486 215.028 124.166 213.498 124.166 211.46C124.166 209.421 123.486 207.891 122.212 206.787C120.938 205.597 119.068 205.088 116.689 205.088H107.939V217.831ZM146.509 253.683V191.579H168.513C172.846 191.579 176.924 192.174 180.747 193.448C184.57 194.722 188.054 196.507 191.112 198.971C194.17 201.349 196.634 204.578 198.418 208.656C200.117 212.734 201.052 217.406 201.052 222.674C201.052 227.856 200.118 232.529 198.418 236.606C196.634 240.685 194.17 243.913 191.112 246.292C188.053 248.755 184.57 250.539 180.747 251.814C176.924 253.088 172.846 253.683 168.513 253.683H146.509ZM162.056 240.175H166.644C169.108 240.175 171.402 239.92 173.526 239.325C175.564 238.731 177.519 237.796 179.388 236.522C181.172 235.248 182.616 233.463 183.636 231.085C184.655 228.706 185.165 225.902 185.165 222.674C185.165 219.36 184.655 216.557 183.636 214.178C182.616 211.799 181.172 210.015 179.388 208.741C177.519 207.467 175.565 206.532 173.526 205.937C171.402 205.343 169.108 205.088 166.644 205.088H162.056V240.175ZM209.038 253.683V191.579H253.216V205.088H224.925V215.027H247.524V228.451H224.925V253.683H209.038Z" fill="white"></path></svg></span>
      <span class="text">
        <ul class="tiles">
          <li class="bold">Important Doc</li>
          <li>Size: 9.54 MB</li>
          <li><button type="button">Preview</button></li>
        </ul>
      </span>	
    </li>
  </ul> -->

  </div>
</template>

<script setup lang="ts">
import { computed, ref, Ref, watch } from 'vue'
import type { IFileMeta } from 'jackal.js'
import SingleFile from '@/components/Storage/SingleFile.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import useEventsBus from '@/helpers/eventBus'
import { prop } from 'vue-class-component'
import { miscSvgList } from '@/helpers/globals'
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
