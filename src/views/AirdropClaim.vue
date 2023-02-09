<template>
  <div class="template-container">
    <div class="main-container">
      <main class="airdrop-main">
        <h1>Airdrop Claim</h1>
        <div class="claim box">
          <ul>
            <li class="address">
              <span>Your Jackal Address:</span>
              {{ data.jklAddr.value }}
            </li>
            <li class="secretaddress">
              <span>Your Secret Network Address:</span>
              {{ data.scrtAddr.value }}
            </li>
          </ul>
          <button class="cta" @click="processClaim">Claim</button>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'
import { triggerAlertsEvent } from '@/helpers/eventBus'

interface IDataStore {
  verificationUrl: string
  jklAddr: Ref<string>
  scrtAddr: Ref<string>
}
const data: IDataStore = {
  verificationUrl: 'https://airdropdb.jackalprotocol.com/verify',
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
.airdrop-main {
  display: flex;
  flex-flow: column;
  align-items: center;
}
.claim {
    display: inline-block;
    padding: 1rem 2rem 2rem;
}
.claim ul {
    padding: 0 0 0 1rem;
}
.claim ul li {
    line-height: 2;
}
</style>
