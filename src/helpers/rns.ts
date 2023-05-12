import type { IRnsRecordItem } from 'jackal.js/dist/interfaces'
import { triggerLoadingEvent } from '@/helpers/eventBus'
import { activeStore } from '@/pseudovuex'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { blockToDate } from 'jackal.js'
import config from '@/config'

const store = activeStore as IPseudovuex
const deployMode: string = import.meta.env.MODE

export async function addRnsSubRecord(recordValues: IRnsRecordItem) {
  triggerLoadingEvent('TBD')
  const msg = store.globalRns.makeAddRecordMsg(recordValues)
  await store.globalWallet
    .getProtoHandler()
    .debugBroadcaster([msg], {})
    .catch((err) => {
      alert(err)
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

export async function manageRnsMeta(meta: any) {
  triggerLoadingEvent('TBD')
  const msg = store.globalRns.makeAddRecordMsg(meta)
  await store.globalWallet
    .getProtoHandler()
    .debugBroadcaster([msg], {})
    .catch((err) => {
      alert(err)
      console.error(err)
      triggerLoadingEvent()
    })
  triggerLoadingEvent()
}

export async function formatRnsExpiration(
  rnsExpiration: number | string
): Promise<string> {
  console.log('formatRnsExpiration()')
  console.log(config[deployMode].txAddr)
  const dd = await blockToDate(
    config[deployMode].txAddr,
    2000000,
    rnsExpiration
  )
  return dd.toLocaleString('default', {
    year: 'numeric',
    month: 'long',
    day: '2-digit'
  })
}
