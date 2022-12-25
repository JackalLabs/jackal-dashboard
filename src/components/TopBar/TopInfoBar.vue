<template>
  <header class="infobar">
      <component
        v-for="(element, index) in props.components"
        :key="index"
        :is="topBarComponents[element]" 
      />
      <div class="account-info">
        <span class="icon jackal" aria-hidden="true">
          <img src="@/assets/tokens/jkl_token_icon.png" alt=""/>
        </span>
        <span class="text">
          Jackal
            <div>{{ data.jklBalance.value }} JKL</div>
        </span>
        <span class="icon" aria-hidden="true">
          <WalletIcon />
        </span>
        <span class="text">
          {{ standardizeName(props.activeStore.getPrimaryRns()) }}
        </span>
      </div>
    </header>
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

<style lang="scss">
/* all styles related to only elements in this file */

/**  STRUCTURE  **/
header.infobar {
  display: flex;
  padding-left:5rem;
}

.account-info {
  display:inline-block;
  flex:0 0 auto;
  margin: 1rem 1rem 0 auto;
  text-align: right;
}


/** ACCOUNT INFO **/
.account-info span {
  display:inline-block;
  vertical-align: middle;
  margin-left:1rem;
  text-align: center;
}
.account-info span.icon {
  width:1.25rem;
  height:1.25rem;
}
.account-info span.icon.jackal {
  width:2rem;
  height:2rem;
}

.account-info svg,
.account-info svg path,
.account-info img {
  display:block;
  width:100%;
  height:100%;
  fill:var(--clr-white)!important;
}
/** LIGHT MODE **/
[curr-mode="light"] .account-info svg,
[curr-mode="light"] .account-info svg path {
  fill:var(--clr-black-fogra) !important;
}
</style>
