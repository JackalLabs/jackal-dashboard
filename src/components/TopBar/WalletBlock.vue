<template>
  <div class="wallet">
    <div class="token">
      <img class="token-icon" src="@/assets/tokens/jkl_token_icon.png" />
      <div class="token-info">
        <p class="grey-text">{{ data.jklBalance.value }} JKL</p>
      </div>
    </div>
    <div id="app-wallet" class="wallet">
      <WalletIcon />
      <p class="grey-text">{{ props.activeStore.getPrimaryRns() }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import { ref, Ref } from 'vue'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  jklBalance: Ref<string>
}

const data: IDataStore = {
  jklBalance: ref(await props.activeStore.getJackalBalance())
}
</script>

<style scoped>

</style>
