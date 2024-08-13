<template>
  <div class="wallet-info">
    <div class="each">
      <div class="text-wrapper">
        <p>Coney'sWallet</p>
        <span>jkl12...565</span>
      </div>
      <div class="btn-wrapper">
        <CopyIcon />
        <ExternalLinkIcon />
        <DisconnectIcon />
      </div>
    </div>
    <div class="each">
      <div class="text-wrapper">
        <p>1280.23JKL</p>
        <span>$95,025 USD</span>
      </div>
      <div class="btn">Get JKL</div>
    </div>
    <div class="each">
      <div class="text-wrapper">
        <p>268.52 GB of 400 GB used</p>
        <span>Storage plan expires in 99 years</span>
      </div>
      <div class="btn">Purchase Storage</div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useJackalStore } from '@/stores'
  import CopyIcon from '../../assets/svg/vault-icons/CopyIcon.vue'
  import DisconnectIcon from '../../assets/svg/vault-icons/DisconnectIcon.vue'
  import ExternalLinkIcon from '../../assets/svg/vault-icons/ExternalLinkIcon.vue'
  const jackal = useJackalStore()
</script>

<style lang="scss">
  .wallet-info {
    background: var(--clr-off-black);
    color: var(--clr-cream);
    padding: 20% 15%;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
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
  }
</style>
