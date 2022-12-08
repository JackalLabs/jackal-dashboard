<template>
  <div class="top-info-bar">
    <component
      v-for="(element, index) in props.components"
      :key="index"
      :is="topBarComponents[element]" />
    <div class="r-align">
      <div class="token">
        <img class="token-icon" src="@/assets/tokens/jkl_token_icon.png" />
        <div class="token-info">
          <p class="grey-text">{{ data.jklBalance.value }} JKL</p>
        </div>
      </div>
      <div id="app-wallet" class="wallet">
        <WalletIcon />
        <p class="grey-text">{{ standardizeName(props.activeStore.getPrimaryRns()) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, Ref } from 'vue'
import IPseudovuex from '@/interfaces/classes/IPseudovuex'
import WalletIcon from '@/assets/svg/WalletIcon.vue'
import { topBarComponents } from '@/helpers/componentSets'

const props = defineProps<{ activeStore: IPseudovuex, components: string[] }>()

interface IDataStore {
  jklBalance: Ref<string>
}

const data: IDataStore = {
  jklBalance: ref(await props.activeStore.getJackalBalance())
}

function standardizeName (name: string): string {
  return (name.length > 15) ? `${name.substring(0, 8)}...${name.substring(name.length - 1, name.length - 5)}` : name
}
</script>

<style scoped lang="scss">


.balances {
  padding: 1rem 2rem;
}

.token{
  display: flex;
  align-items: center;
}
.token-icon{
  max-width: 30px;
  max-height: 30px;
  margin-right: 1rem;
}
.token-info{
  line-height: 10px;
}

</style>
