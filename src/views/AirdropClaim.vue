<template>
  <div class="claim">
    <h1>Airdrop Claim</h1>
    <span>Your Jackal Address: {{ data.jklAddr.value }}</span>
    <span>Your Secret Network Address: {{ data.scrtAddr.value }}</span>
    <button @click="processClaim">Claim</button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import useEventsBus from '@/helpers/eventBus'

window.addEventListener('keplr_keystorechange', () => {
  console.log('Key store in Keplr is changed. Refreshing...')
  window.location.reload()
})

const { eventEmit } = useEventsBus()
function triggerAlertsEvent (message: string, error: boolean) {
  eventEmit('alerts', { message, error })
}
interface IDataStore {
  verificationUrl: string
  jklAddr: Ref<string>
  scrtAddr: Ref<string>
}
const data: IDataStore = {
  verificationUrl: '',
  jklAddr: ref(''),
  scrtAddr: ref('')
}

async function processClaim () {
  if (window.keplr) {
    const signed = {
      ...(await window.keplr.signArbitrary(
        'secret-4',
        data.scrtAddr.value,
        data.jklAddr.value
      )),
      ...{
        scrtAddr: data.scrtAddr.value,
        jklAddr: data.jklAddr.value
      }
    }
    const response = await fetch(data.verificationUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      referrerPolicy: 'no-referrer',
      body: JSON.stringify(signed)
    })
    // TODO
    if (response) {
      triggerAlertsEvent('success', false)
    } else {
      triggerAlertsEvent('fail', true)
    }
  } else {
    throw new Error('Keplr must be installed!')
  }
}

onMounted(async () => {
  if (window.keplr) {
    data.jklAddr.value = (await window.keplr.getKey('jackal-1')).bech32Address
    data.scrtAddr.value = (await window.keplr.getKey('secret-4')).bech32Address
  } else {
    throw new Error('Keplr must be installed!')
  }
})
</script>

<style scoped lang="scss">

</style>
