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
            <SingleFileUnified
              :activeStore="props.activeStore"
              :meta="fileMeta"
              :isLine="true"
            />
          </tr>
          </tbody>
        </template>

        <template v-else>
          <h3>Ready to upload!</h3>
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
          <SingleFileUnified
            v-for="(fileMeta, index) in files"
            :key="index"
            :activeStore="props.activeStore"
            :meta="fileMeta"
            :isLine="false"
          />
        </template>

        <template v-else>
          <h3>Ready to upload!</h3>
        </template>
      </ul>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Ref } from 'vue'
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

const files = computed(() => Object.values(props.activeStore.currDir?.getChildFiles() || {}) || [])

function changeMode (modeKey: number) {
  data.displayMode.value = modeKey
}

</script>

<style lang="scss"></style>
