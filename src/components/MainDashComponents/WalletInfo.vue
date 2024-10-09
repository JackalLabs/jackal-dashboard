<template>
  <div class="wallet-info">
    <div>
      <XIcon id="x-icon" @click="local.closePopup" />
    </div>
    <div class="each">
      <div class="text-wrapper">
        <p>{{ standardizeName(getWalletName()) }}</p>
        <span>{{ standardizeName(getAddress()) }}</span>
      </div>
      <div class="btn-wrapper">
        <CopyIcon @click="copyAddress" />
        <a
          :href="`https://ping.pub/jackal/account/${jackal.address}`"
          target="_blank"
          ><ExternalLinkIcon
        /></a>
        <DisconnectIcon />
      </div>
    </div>
    <div class="each">
      <div class="text-wrapper">
        <p>{{ realBalance }} / {{ jklBalance }}</p>
        <span>${{ (Number(jklBalance) * jklPrice).toFixed(2) }} USD</span>
      </div>
      <div class="btn" @click="getJKL">Get JKL</div>
    </div>
    <div class="each">
      <div class="text-wrapper">
        <p>{{ gbUsed }} GB of {{ gbAvailable }} GB used</p>
        <span>Storage plan expires in {{ timeLeft }}</span>
      </div>
      <div class="btn" @click="getJKL">Purchase Storage</div>
    </div>
    <ThinDarkHorizontal class="thin-dark" />
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore, useLocalStore } from '@/stores'
  import { standardizeName } from '@/helpers/util.ts'
  import { onMounted, ref } from 'vue'

  import CopyIcon from '../../assets/svg/vault-icons/CopyIcon.vue'
  import DisconnectIcon from '../../assets/svg/vault-icons/DisconnectIcon.vue'
  import ExternalLinkIcon from '../../assets/svg/vault-icons/ExternalLinkIcon.vue'
  import XIcon from '../../assets/svg/vault-icons/XIcon.vue'
  import ThinDarkHorizontal from '@/assets/svg/Tiles/ThinDarkHorizontal.vue'
  import router from '@/router'
  import { toast } from 'vue3-toastify'
  import { DCoin } from '@jackallabs/jackal.js-protos'

  const jackal = useJackalStore()
  const local = useLocalStore()

  const realBalance = ref<string>('0')
  const jklBalance = ref<string>('0')
  const jklPrice = ref<number>(0)

  const gbUsed = ref<any>()
  const gbAvailable = ref<any>()
  const timeLeft = ref<any>()

  function getJKL() {
    router.push('/plans')
  }

  function getWalletName(): string {
    if (!jackal.client) {
      return ''
    }
    return jackal.client.getWalletDetails().name
  }
  function getAddress(): string {
    if (!jackal.client) {
      return ''
    }
    return jackal.client.getJackalAddress()
  }

  function copyAddress() {
    navigator.clipboard.writeText(jackal.address)
    toast('Address copied')
  }

  async function formatJklAmount(): Promise<void> {
    if (!jackal.client) {
      return
    }

    const bal = await jackal.client.getHostNetworkBalance(jackal.client.getHostAddress(), "ibc/926432AE1C5FA4F857B36D970BE7774C7472079506820B857B75C5DE041DD7A3")
    realBalance.value = (bal.amount / 1000000).toLocaleString(undefined, {
      maximumFractionDigits: 2
    })


    const coin = await jackal.client.getJklBalance()
    jklBalance.value = (coin.amount / 1000000).toLocaleString(undefined, {
      maximumFractionDigits: 2
    })
  }

  onMounted(async () => {
    formatJklAmount()

    const url =
      'https://api.coingecko.com/api/v3/simple/price?ids=jackal-protocol&vs_currencies=usd'
    jklPrice.value = await fetch(url)
      .then((res) => res.json())
      .then((res) => res['jackal-protocol'].usd)

    const data = await jackal.getStoragePlanInfo()
    if (!data) {
      return
    }
    gbUsed.value = data.gbUsed
    gbAvailable.value = data.gbAvailable
    timeLeft.value = data.timeLeft
  })
</script>

<style lang="scss">
  .wallet-info {
    background: var(--clr-off-black);
    color: var(--clr-cream);
    padding: 50% 15%;
    margin-top: -35%;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    position: relative;
  }
  #x-icon {
    float: right;
  }
  #x-icon:hover {
    transform: scale(1.2);
    transition: 0.2s ease-in-out;
    cursor: pointer;
  }
  .wallet-info .each {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;
  }

  .wallet-info .each .text-wrapper {
    display: flex;
    flex-direction: column;
    font-size: 25px;
  }
  .wallet-info .each p {
    margin: 10px 0;
  }

  .wallet-info .each .text-wrapper span {
    color: #6a6a6a;
    font-size: 18px;
  }

  .wallet-info .each .btn {
    color: var(--clr-off-black);
    background: var(--clr-cream);
    padding: 1rem 1.5rem;
  }

  .wallet-info .btn-wrapper {
    display: flex;
    gap: 10px;
  }
  .wallet-info .btn-wrapper > * {
    background: var(--clr-cream);
    padding: 10px;
    height: 30px;
    width: 30px;
    cursor: pointer;
  }

  .wallet-info .thin-dark {
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: 2;
    // width: 70vw;
  }

  a {
    margin: 0;
  }
</style>
