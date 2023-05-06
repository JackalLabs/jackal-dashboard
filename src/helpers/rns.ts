import type { IRnsRecordItem } from 'jackal.js/dist/interfaces'
import { triggerLoadingEvent } from '@/helpers/eventBus'
import { activeStore } from '@/pseudovuex'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'

const store = activeStore as IPseudovuex

export async function addRnsSubRecord (recordValues: IRnsRecordItem) {
  triggerLoadingEvent('TBD')
  const msg = store.globalRns.makeAddRecordMsg(recordValues)
  await store.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      alert(err)
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

export function manageRnsMeta (meta:) {
  triggerLoadingEvent('TBD')
  const msg = store.globalRns.makeAddRecordMsg(recordValues)
  await store.globalWallet.getProtoHandler().debugBroadcaster([msg], {})
    .catch(err => {
      alert(err)
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

