<template>
  <PopupModal>
    <template v-slot:contents>
      <div class="rns-details-modal">
        <div v-outside="dismiss">
          <h3>{{ data.details.name }}</h3>
          <button @click="dismiss">
            <component :is="miscSvgList.cancel" />
          </button>
          <ul class="rnsDetails">
            <li>Expiration: {{ formatExpiration() }}</li>
            <li>Current Owner: {{ data.details.value }}</li>
            <li>Data: {{ parseDataField() }}</li>
            <li v-if="data.details.subdomains.length > 0">
              <h4>Subdomains</h4>
              <ul>
                <li
                  v-for="(sub, index) in data.details.subdomains"
                  :key="index"
                >
                  {{ sub.name }}
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </template>
  </PopupModal>
</template>

<script setup lang="ts">
import PopupModal from '@/components/Modals/PopupModal.vue'
import { miscSvgList } from '@/helpers/globals'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { IRnsOwnedItem } from 'jackal.js/dist/interfaces'
import { blockToDate } from 'jackal.js'
import { IRnsRecordItem } from 'jackal.js/dist/interfaces'
import { triggerLoadingEvent } from '@/helpers/eventBus'

const props = defineProps<{
  activeStore: IPseudovuex,
  name: string,
  meta?: IRnsOwnedItem
}>()

interface IDataStore {
  details: IRnsOwnedItem
}

const data: IDataStore = {
  details: props.meta || await props.activeStore.globalRns.findSingleRns(props.name)
}

const emit = defineEmits(['dismiss'])

async function formatExpiration () {
  return blockToDate(2000000, data.details.expires)
    .toLocaleString('default', { year: 'numeric', month: 'long', day: '2-digit' })
}
function parseDataField () {
  try {
    return JSON.parse(data.details.data)
  } catch (err) {
    alert(err)
    return data.details.data
  }
}

async function addRecord (recordValues: IRnsRecordItem) {
  triggerLoadingEvent('TBD')
  const msg = props.activeStore.globalRns.makeAddRecordMsg(recordValues)
  await props.activeStore.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

function dismiss () {
  console.log('dismiss triggered')
  emit('dismiss')
}
</script>

<style lang="scss">
.prop-details-modal {
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.prop-details-modal div {
  height: 85vh;
  width: 85vw;
}
</style>
