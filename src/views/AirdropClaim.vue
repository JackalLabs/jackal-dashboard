<template>
  <div class="claim">
    <h1>Airdrop Claim</h1>
    <ul>
      <li>
        <span>Your Jackal Address:</span>
        <ul>
          <li>
            {{ data.jklAddr.value }}
          </li>
        </ul>
      </li>
      <li>
        <span>Your Secret Network Address:</span>
        <ul>
          <li>
            {{ data.scrtAddr.value }}
          </li>
        </ul>
      </li>
      <li>
        <button @click="processClaim">Claim</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import useEventsBus from '@/helpers/eventBus'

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
      .then(res => res.json())

    if (response.success) {
      triggerAlertsEvent(response.msg, false)
    } else {
      triggerAlertsEvent(response.msg, true)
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

<style lang="scss">
button {
  display: block;
  width:calc(100% - 2rem);
  text-align:left;
  padding: 1rem .5rem;
  margin: 0.5rem 0 .5rem 1rem;
  border-radius: 0.5rem;
  transition: 0;
  overflow: hidden;
  background:none;
  border:none;
  position:static;
}
</style>
