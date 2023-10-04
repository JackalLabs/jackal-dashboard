import type { IRnsRecordItem } from '@jackallabs/jackal.js'
import { blockToDateFixed } from '@jackallabs/jackal.js'
import { triggerLoadingEvent } from '@/helpers/eventBus'
import { activeStore } from '@/pseudovuex'

export async function addRnsSubRecord(recordValues: IRnsRecordItem) {
  if (!activeStore) {
    throw new Error('Wallet must be connected first!')
  }
  triggerLoadingEvent('TBD')
  const msg = activeStore.globalRns.makeAddRecordMsg(recordValues)
  await activeStore.globalWallet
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
  if (!activeStore) {
    throw new Error('Wallet must be connected first!')
  }
  triggerLoadingEvent('TBD')
  const msg = activeStore.globalRns.makeAddRecordMsg(meta)
  await activeStore.globalWallet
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
  if (!activeStore) {
    throw new Error('Wallet must be connected first!')
  }
  console.log('formatRnsExpiration()')
  const dd = await blockToDateFixed({
    blockTime: activeStore.getBlockDuration(),
    currentBlockHeight: 2000000,
    targetBlockHeight: rnsExpiration
  })
  return dd.toLocaleString('default', {
    year: 'numeric',
    month: 'long',
    day: '2-digit'
  })
}
