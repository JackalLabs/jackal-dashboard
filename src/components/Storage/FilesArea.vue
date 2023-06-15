<template>
  <div>
    <template v-if="data.displayMode.value === 0">
      <button class="mode-toggle" type="button" @click="changeMode(1)">
        Display Mode
      </button>
      <table class="files-table">
        <thead>
          <tr>
            <th aria-sort="ascending" class="nowrap" scope="col">File Type</th>
            <th scope="col">
              <button type="button">
                File Name
                <span aria-hidden="true" class="icon">
                  <component :is="miscSvgList['sort']" />
                </span>
              </button>
            </th>
            <th scope="col">
              <button type="button">
                File Size
                <span aria-hidden="true" class="icon">
                  <component :is="miscSvgList['sort']" />
                </span>
              </button>
            </th>
            <th scope="col">Options</th>
          </tr>
        </thead>
        <template v-if="files.length > 0">
          <tbody>
            <tr v-for="(fileMeta, index) in files" :key="index">
              <SingleFileUnified
                :activeStore="props.activeStore"
                :isLine="true"
                :meta="fileMeta"
              />
            </tr>
          </tbody>
        </template>

        <template v-else>
          <tbody>
            <tr>
              <td></td>
              <td>
                <h3>Ready to upload!</h3>
              </td>
            </tr>
          </tbody>
        </template>
      </table>
    </template>

    <template v-else>
      <button class="mode-toggle" type="button" @click="changeMode(0)">
        Display Mode
      </button>
      <ul class="tiles files">
        <template v-if="files.length > 0">
          <SingleFileUnified
            v-for="(fileMeta, index) in files"
            :key="index"
            :activeStore="props.activeStore"
            :isLine="false"
            :meta="fileMeta"
          />
        </template>

        <template v-else>
          <h3>Ready to upload!</h3>
        </template>
      </ul>
    </template>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { computed, ref } from 'vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { miscSvgList } from '@/helpers/globals'
  import SingleFileUnified from '@/components/Storage/SingleFileUnified.vue'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    displayMode: Ref<number>
  }

  const data: IDataStore = {
    displayMode: ref(0)
  }

  const files = computed(
    () => Object.values(props.activeStore.currDir?.getChildFiles() || {}) || []
  )

  function changeMode(modeKey: number) {
    data.displayMode.value = modeKey
  }
</script>

<style lang="scss"></style>
