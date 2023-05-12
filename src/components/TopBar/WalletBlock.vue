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
      <p class="grey-text">
        {{ standardizeName(props.activeStore.getPrimaryRns()) }}
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import type { Ref } from 'vue'
  import { ref } from 'vue'
  import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
  import { standardizeName } from '@/helpers/util'

  const props = defineProps<{ activeStore: IPseudovuex }>()

  interface IDataStore {
    jklBalance: Ref<string>
  }

  const data: IDataStore = {
    jklBalance: ref(await props.activeStore.getJackalBalance())
  }
</script>

<style scoped></style>
