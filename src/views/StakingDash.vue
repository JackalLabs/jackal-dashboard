<template>
  <div class="template-container">
    <TopInfoBar :activeStore="props.activeStore" :components="data.topBarElements" />
    <div class="main-container">
      <main>
        <h1>Staking</h1>
        <h2>Coming Soon</h2>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IStakingValidator } from 'jackal.js'
import { ref } from 'vue'
import type { Ref } from 'vue'

import ValidatorPanel from '@/components/Governance/ValidatorPanel.vue'
import StakingPanel from '@/components/Governance/StakingPanel.vue'
import TopInfoBar from '@/components/TopBar/TopInfoBar.vue'
import type IPseudovuex from '@/interfaces/classes/IPseudovuex'
import type { ICoin, IMiner } from 'jackal.js/dist/interfaces'

const props = defineProps<{ activeStore: IPseudovuex }>()

interface IDataStore {
  topBarElements: string[],
  jklBalance: Ref<string>,
  stakedTotal: Ref<string>,
  claimableTotal: Ref<string>,
  allDelegatorValidators: IStakingValidator[],
  allValidators: IStakingValidator[]
}

const data: IDataStore = {
  topBarElements: [],
  jklBalance: ref(await props.activeStore.getJackalBalance()),
  stakedTotal: ref((Number(await props.activeStore.globalGov.getTotalStaked()) / 1000000).toLocaleString()),
  claimableTotal: ref(await props.activeStore.getTotalClaimableRewards()),
  allDelegatorValidators: await props.activeStore.globalGov.getAllDelegatorValidatorDetails(),
  allValidators: await props.activeStore.globalGov.getAllValidatorDetails('')
}

console.log('Data', data)

// Async functions (without parameters) relating to govHandler

async function calculateClaimableTotal () {
  const rewards = await props.activeStore.globalGov.getTotalRewards()
  const totalRewards = rewards.total.reduce((acc: number, coin: ICoin) => {
    acc += Number(coin.amount)
    return acc
  }, 0)
  return (totalRewards / 1000000).toLocaleString()
}
const totalClaimable = await calculateClaimableTotal()

// async function claimingDelegatorRewards (validatorAddresses: string[]) {
//   const validatorArray = (await props.activeStore.globalGov.claimDelegatorRewards(validatorAddresses)).map((val: IStakingValidator) => val.operatorAddress)
//   return await props.activeStore.globalGov.claimDelegatorRewards(validatorArray)
// }

</script>

<style lang="scss">
ul {
  list-style-type: none;
}
</style>
