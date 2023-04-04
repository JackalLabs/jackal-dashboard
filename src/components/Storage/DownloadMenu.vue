<template>
  <aside ref="component" class="storage-menu">
    <div class="box">
      <div class="uploads">
        <h2>
          Downloads
          <button @click="closeDownloads">
            <component :is="miscSvgList.cancel" />
          </button>
        </h2>

        <div class="dropzone">

          <div class="ready">
            <div class="queue-list">
              <div
                v-for="(name, index) in Object.keys(downloadProgress)"
                :key="index"
                class="file"
                @click="makeMagic(name)"
              >
                <span>{{ truncate(name) }} | {{ downloadProgress[name].track }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { downloadAsFile, truncate } from '@/helpers/util'
import { downloadProgress } from '@/pseudovuex/siblingLinks'
import { miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const props = defineProps<{ activeStore: IPseudovuex }>()

function closeDownloads () {
  downloadProgress.value = {}
}
function makeMagic (name: string) {
  const file = props.activeStore.getCompletedDownload(name)
  if (file && downloadProgress.value[name].track === 100) {
    downloadAsFile(file)
  } else {
    alert('Please wait for download to complete!')
  }
}
</script>

<style lang="scss">
aside.storage-menu {
    background: none;
}
aside.storage-menu .box {
    padding: 2rem .5rem 1rem;
}
aside.storage-menu .box .uploads h2 {
    margin: .75rem .5rem 1.5rem;
}

aside.storage-menu .box .uploads h2 + .dropzone {
    text-align:center;
    padding: 2rem .5rem 0;
    border-radius: .5em;
    border: 1px solid transparent;
    position: relative;
    margin:0 0 1rem 0;
}
.dropzone::after {
    content: "";
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--clr-independence);
    opacity: .5;
    border-radius: .5rem;
}
.dropzone.active {
    border: 1px dashed #078286;
}
[curr-mode="light"] .dropzone::after {
    background: var(--clr-gray-lavendar);
}

/* before soemthing is dropped */

.waiting {
    height: 100%;
    width: 100%;
    filter: blur(0px);
    transition: ease-in-out 0.1s;
    position: relative;
    z-index: 1;
}
.waiting p {
    margin:0;
}
.waiting.active {
    filter: blur(5px);
}

aside.storage-menu .box .uploads h2 + .dropzone .waiting svg + .dragndrop {
    line-height: 0px;
     padding: 1rem 0;
}

aside.storage-menu .box .uploads .grey-text {
    display: block;
    width: 100%;
    text-align: center;
    font-weight: bolder;
    padding: 1rem 0;
    margin: 0;
}


/* after an item has been added */
.dropzone .ready {
    position:relative;
    z-index:1;
}
.dropzone .ready .queue-list {
    width:100%;
    padding-bottom:1rem;
}


.dropzone .ready .queue-list .file {
    position: relative; /* to position remove control */
    display: block;
    width: 100%;
    line-height: 1;
    background: var(--clr-box-bg);
    margin-bottom: 1rem;
    padding: 1.5em .5rem .5em;
    border-radius: .25rem;
    cursor: pointer;
}
[curr-mode="light"] .dropzone .ready .queue-list .file {
    background:#fafafa;
}

.dropzone .ready .queue-list .file span {
    font-size: .85em;
    display: block;
    width: 100%;
    line-height:1.5;
}

/* remove control */
.dropzone .ready .queue-list .file button {
    background: #880808;
    position: absolute;
    height:1rem;
    width:1rem;
    top: .25em;
    right:.25em;
    border-radius: .15rem;
}
[curr-mode="light"] .dropzone .ready .queue-list .file button {
    background: #FAA0A0;
    opacity:.8;
}

.dropzone .ready .queue-list .file button svg {
    position:absolute;
    top:50%;
    left:50%;
    transform:translateX(-50%) translateY(-50%);
}



.primary-btn {
    padding: .5rem 2rem;
    margin:1rem 0;
    width: 100%;
    border-radius: .5rem;
    background-color: #258181;
    color: #FFFFFF;
    font-weight: bold;
    border: 1px solid transparent;
}

.primary-btn:hover {
    cursor: pointer;
    border: 1px solid #078286;
}


.integrations {
    display: flex;
    flex-direction: column;
    padding: 0 2rem;
}
.integration-list {
    display: flex;
    align-items: center;
}
.integration-icon {
    max-width: 50px;
    max-height: 50px;
    margin-right: 1rem;
}
.integration-info {
    line-height: 20px;
}

.loading-animation {
    margin-left: 17%;
    margin-bottom: 10%;
    opacity: 85%;
    max-width: 70%;
}
</style>
