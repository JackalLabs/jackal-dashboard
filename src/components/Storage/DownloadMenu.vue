<template>
<div ref="component" class="box downloads">
  <h2>Downloads</h2>
  
  <button @click="closeDownloads" aria-label="Close" class="close">
    <span aria-hidden="true">
      <component :is="miscSvgList.cancel" />
    </span>
  </button>

  <ul
    v-for="(name, index) in Object.keys(downloadProgress)"
    :key="index"
    @click="makeMagic(name)"
    class="file-list"
    >
      <li>
        <div class="file">
          <span class="file-name">{{ truncate(name) }}</span> 
          <span class="seperator" aria-hidden="true"> | </span> 
          <span class="percent">{{ downloadProgress[name].track }}%</span>
        </div>
      </li>
    </ul>
  </div>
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

<style lang="scss"></style>
