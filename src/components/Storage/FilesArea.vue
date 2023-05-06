<template>
  <div>
    <template v-if="data.displayMode.value === 0">
      <button
        type="button"
        class="mode-toggle"
        @click="changeMode(1)"
      >
        Display Mode
      </button>
      <table class="files-table">
        <thead>
          <tr>
            <th scope="col" aria-sort="ascending" class="nowrap">
              File Type
            </th>
            <th scope="col">
              <button type="button">
                File Name
                <span class="icon" aria-hidden="true">
                  <component :is="miscSvgList['sort']" />
                </span>
              </button>
            </th>
            <th scope="col">
              <button type="button">
                File Size
                <span class="icon" aria-hidden="true">
                  <component :is="miscSvgList['sort']" />
                </span>
              </button>
            </th>
            <th scope="col">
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
<!--      <template v-if="files.length === 0">-->
<!--        <h3>Ready to upload!</h3>-->
<!--      </template>-->
    </template>

    <template v-else>
      <button
        type="button"
        class="mode-toggle"
        @click="changeMode(0)"
      >
        Display Mode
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
